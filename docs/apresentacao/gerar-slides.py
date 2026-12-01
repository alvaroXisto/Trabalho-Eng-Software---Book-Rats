"""Gera o PDF de slides do BookRats (16:9) com capturas reais do sistema."""
from pathlib import Path

from reportlab.lib.colors import HexColor, white
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfgen import canvas

RAIZ = Path(__file__).resolve().parents[2]
IMAGENS = RAIZ / "docs" / "apresentacao" / "imagens"
SAIDA = RAIZ / "docs" / "apresentacao" / "BookRats-slides.pdf"
LOGO = RAIZ / "react" / "src" / "assets" / "home-icon.png"

LARGURA, ALTURA = 960, 540
MARGEM = 56

CHARCOAL = HexColor("#3d3c3b")
SAGE = HexColor("#dde3ca")
SKY = HexColor("#b2d9f7")
STEEL = HexColor("#487aa1")
MOSS = HexColor("#7c8071")
BRANCO = white
ERRO = HexColor("#c62828")
VERDE = HexColor("#2e7d32")


class Slide:
    def __init__(self, numero, fundo=SAGE, titulo_cor=CHARCOAL):
        self.numero = numero
        self.fundo = fundo
        self.titulo_cor = titulo_cor


def wrap(c, texto, x, y, largura, fonte="Helvetica", tamanho=14, cor=CHARCOAL,
         entrelinha=19):
    c.setFont(fonte, tamanho)
    c.setFillColor(cor)
    for linha in simpleSplit(texto, fonte, tamanho, largura):
        c.drawString(x, y, linha)
        y -= entrelinha
    return y


def bullet(c, texto, x, y, largura, tamanho=14, cor=CHARCOAL, marcador="•"):
    c.setFont("Helvetica-Bold", tamanho)
    c.setFillColor(STEEL)
    c.drawString(x, y, marcador)
    return wrap(c, texto, x + 16, y, largura - 16, tamanho=tamanho, cor=cor)


def fundo(c):
    c.setFillColor(SAGE)
    c.rect(0, 0, LARGURA, ALTURA, stroke=0, fill=1)


def titulo(c, texto, subtitulo=None):
    c.setFillColor(CHARCOAL)
    c.setFont("Helvetica-Bold", 32)
    c.drawString(MARGEM, ALTURA - 70, texto)
    if subtitulo:
        wrap(c, subtitulo, MARGEM, ALTURA - 98, LARGURA - 2 * MARGEM,
             tamanho=14, cor=MOSS, entrelinha=18)


def rodape(c, numero, texto="BookRats — Engenharia de Software — UFLA 2026/2"):
    c.setFont("Helvetica", 9)
    c.setFillColor(MOSS)
    c.drawString(MARGEM, 24, texto)
    c.drawRightString(LARGURA - MARGEM, 24, str(numero))


def imagem(c, caminho, x, y, w, h):
    c.setStrokeColor(HexColor("#ffffff"))
    c.setLineWidth(3)
    c.roundRect(x - 4, y - 4, w + 8, h + 8, 8, stroke=1, fill=0)
    c.drawImage(ImageReader(str(caminho)), x, y, w, h,
                preserveAspectRatio=True, anchor="c", mask="auto")


def cartao(c, x, y, w, h, titulo_texto, corpo, cor_titulo=STEEL):
    c.setFillColor(BRANCO)
    c.roundRect(x, y, w, h, 10, stroke=0, fill=1)
    c.setFillColor(cor_titulo)
    c.setFont("Helvetica-Bold", 13)
    c.drawString(x + 14, y + h - 24, titulo_texto)
    wrap(c, corpo, x + 14, y + h - 44, w - 28, tamanho=11, cor=CHARCOAL,
         entrelinha=14)


def slide_titulo(c):
    c.setFillColor(CHARCOAL)
    c.rect(0, 0, LARGURA, ALTURA, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.rect(0, ALTURA - 8, LARGURA, 8, stroke=0, fill=1)

    try:
        c.drawImage(ImageReader(str(LOGO)), MARGEM, ALTURA - 140, 86, 86,
                    mask="auto")
    except Exception:
        pass

    c.setFillColor(SAGE)
    c.setFont("Helvetica-Bold", 52)
    c.drawString(MARGEM, ALTURA - 220, "BookRats")
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 22)
    c.drawString(MARGEM, ALTURA - 252, "Transforme sua leitura em hábito")

    wrap(c, "Trabalho final de Engenharia de Software — GCC188 — UFLA 2026/2",
         MARGEM, 210, LARGURA - 2 * MARGEM, tamanho=15, cor=SAGE)
    wrap(c, "Álvaro Xisto · Eduardo Cintra · Maike Rosa · Reginaldo Fernandes · Alexandre Borges",
         MARGEM, 178, LARGURA - 2 * MARGEM, tamanho=13, cor=SAGE)
    wrap(c, "github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats",
         MARGEM, 132, LARGURA - 2 * MARGEM, tamanho=13, cor=SKY)
    c.setFont("Helvetica", 11)
    c.setFillColor(HexColor("#a8ad9a"))
    c.drawString(MARGEM, 84, "30/11/2026")
    c.showPage()


def slide_problema(c, numero):
    fundo(c)
    titulo(c, "Problema e proposta",
           "A leitura é um hábito pouco sustentado; o BookRats transforma progresso em motivação.")
    y = 380
    y = bullet(c, "Leitores perdem o controle de páginas, ritmo e metas; planilhas e anotações não engajam.", MARGEM, y, 470)
    y = bullet(c, "A média brasileira é de apenas 3,96 livros por ano por pessoa.", MARGEM, y - 8, 470)
    y = bullet(c, "A proposta é registrar a leitura, visualizar progresso e compartilhar conquistas em comunidade.", MARGEM, y - 8, 470)

    c.setFillColor(CHARCOAL)
    c.roundRect(590, 245, 300, 190, 14, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 38)
    c.drawString(620, 370, "3,96")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 13)
    c.drawString(620, 348, "livros por ano, em média")
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 38)
    c.drawString(620, 285, "MVP")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 13)
    c.drawString(620, 263, "cadastro, biblioteca, metas e feed")
    rodape(c, numero)
    c.showPage()


def slide_funcionalidades(c, numero):
    fundo(c)
    titulo(c, "O que o sistema faz",
           "Fluxo completo de leitura, com autenticação e dados por usuário.")
    itens = [
        ("Cadastro e login", "Validação no front e no back, senha com scrypt e sessão de interface."),
        ("Explorar", "Catálogo de 22 livros com busca por título, autor, gênero ou sinopse."),
        ("Biblioteca", "Quero ler, Lendo e Lido; progresso, remoção e registro de leitura."),
        ("Leitura", "Páginas e minutos por sessão; conclusão automática ao atingir o total."),
        ("Metas", "Meta anual de livros com percentual e restantes."),
        ("Feed e perfil", "Postagens, curtidas e resumo individual de leitura."),
    ]
    x0, y0 = MARGEM, 330
    largura, altura = 270, 92
    for indice, (titulo_texto, texto) in enumerate(itens):
        coluna = indice % 3
        linha = indice // 3
        cartao(c, x0 + coluna * (largura + 25), y0 - linha * (altura + 20),
               largura, altura, titulo_texto, texto)
    rodape(c, numero)
    c.showPage()


def slide_arquitetura(c, numero):
    fundo(c)
    titulo(c, "Arquitetura",
           "SPA React + API Express em camadas, com repositórios em memória e CI no GitHub Actions.")
    caixas = [
        (MARGEM, 300, 240, 120, "SPA React 19", "Vite, Tailwind, React Router\nsessionStorage"),
        (360, 300, 240, 120, "API Express", "Rotas → Controllers → Services\n→ Domínio → Repositórios"),
        (664, 300, 240, 120, "Dados", "Usuários, biblioteca, leituras,\nmetas e feed em memória"),
    ]
    for x, y, w, h, t, s in caixas:
        c.setFillColor(BRANCO)
        c.roundRect(x, y, w, h, 12, stroke=0, fill=1)
        c.setFillColor(STEEL)
        c.setFont("Helvetica-Bold", 15)
        c.drawString(x + 16, y + h - 30, t)
        wrap(c, s, x + 16, y + h - 52, w - 32, tamanho=11, entrelinha=15)
    c.setStrokeColor(STEEL)
    c.setLineWidth(2)
    c.line(296, 360, 354, 360)
    c.line(606, 360, 660, 360)
    c.setFillColor(STEEL)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(300, 380, "HTTP/JSON")
    c.drawString(612, 380, "Repository")

    c.setFillColor(CHARCOAL)
    c.roundRect(MARGEM, 120, 848, 130, 12, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 15)
    c.drawString(MARGEM + 18, 220, "Princípios aplicados")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 12)
    linhas = [
        "Separação de interesses: domínio não conhece HTTP; controllers não contêm regra de negócio.",
        "Repository + injeção de dependência: serviços testáveis com repositórios em memória.",
        "Erros de domínio padronizados (ErroDeDominio) e middleware central de tratamento.",
        "CI executa 61 testes, lint e build a cada push/PR.",
    ]
    y = 196
    for linha in linhas:
        c.drawString(MARGEM + 18, y, "•")
        wrap(c, linha, MARGEM + 32, y, 800, tamanho=11, cor=SAGE, entrelinha=14)
        y -= 24
    rodape(c, numero)
    c.showPage()


def slide_requisitos(c, numero):
    fundo(c)
    titulo(c, "Requisitos e rastreabilidade",
           "O MVP cobre autenticação, catálogo, biblioteca, leitura, meta anual e feed.")
    dados = [
        ("RF-01", "Cadastro", "Atendido"),
        ("RF-02", "Login", "Parcial (sem token)"),
        ("RF-03", "Busca", "Atendido (catálogo local)"),
        ("RF-04", "Biblioteca", "Atendido"),
        ("RF-05", "Upload manual", "Não implementado"),
        ("RF-06", "Leitura", "Parcial (sem cronômetro)"),
        ("RF-07", "Metas", "Parcial (meta anual)"),
        ("RF-08", "Feed", "Parcial (curtidas)"),
        ("RF-09", "Postagem", "Atendido"),
        ("RF-10", "Validação", "Atendido"),
    ]
    y = 360
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(MOSS)
    c.drawString(MARGEM, y + 8, "ID")
    c.drawString(MARGEM + 60, y + 8, "Requisito")
    c.drawString(MARGEM + 330, y + 8, "Situação final")
    y -= 8
    for indice, (ident, nome, situacao) in enumerate(dados):
        if indice % 2 == 0:
            c.setFillColor(HexColor("#e8ecd9"))
            c.rect(MARGEM, y - 7, 848, 24, stroke=0, fill=1)
        c.setFillColor(CHARCOAL)
        c.setFont("Helvetica-Bold", 11)
        c.drawString(MARGEM, y, ident)
        c.setFont("Helvetica", 11)
        c.drawString(MARGEM + 60, y, nome)
        c.setFillColor(VERDE if situacao.startswith("Atendido") else
                       (HexColor("#b26a00") if situacao.startswith("Parcial") else ERRO))
        c.setFont("Helvetica-Bold", 11)
        c.drawString(MARGEM + 330, y, situacao)
        y -= 27
    wrap(c, "Evidência: docs/requisitos/requisitos.md, HUs e docs/testes/evidencias-testes.md.",
         MARGEM, 45, 848, tamanho=10, cor=MOSS)
    rodape(c, numero)
    c.showPage()


def slide_padroes(c, numero):
    fundo(c)
    titulo(c, "Decisões, padrões e qualidade",
           "Escolhas que sustentam a evolução do MVP.")
    y = 380
    y = bullet(c, "Repository + injeção de dependência: troca de memória por banco sem alterar regras.", MARGEM, y, 820)
    y = bullet(c, "Entidade Usuario e validadores de domínio; hash scrypt com salt e timingSafeEqual.", MARGEM, y - 10, 820)
    y = bullet(c, "ErroDeDominio + middleware central: respostas 400/401/404/409/500 padronizadas.", MARGEM, y - 10, 820)
    y = bullet(c, "Camadas: config, routes, controllers, services, domain, repositories, security.", MARGEM, y - 10, 820)
    y = bullet(c, "Front: serviços de API, rotas protegidas, componentes reutilizáveis e estados de erro.", MARGEM, y - 10, 820)
    y = bullet(c, "Testes: node:test, fetch nativo, 10 arquivos e 61 verificações automatizadas.", MARGEM, y - 10, 820)

    c.setFillColor(CHARCOAL)
    c.roundRect(MARGEM, 90, 848, 110, 12, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 15)
    c.drawString(MARGEM + 18, 170, "Rastreabilidade")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 11)
    c.drawString(MARGEM + 18, 146, "Requisito → Issue → Sprint → Código → Teste → Evidência")
    c.drawString(MARGEM + 18, 124, "GitHub Project, tags sprint-01..08 e versao-final")
    rodape(c, numero)
    c.showPage()


def slide_captura(c, numero, arquivo, titulo_texto, subtitulo, legenda):
    fundo(c)
    titulo(c, titulo_texto, subtitulo)
    caminho = IMAGENS / arquivo
    if caminho.exists():
        imagem(c, caminho, MARGEM, 80, 848, 350)
    c.setFont("Helvetica", 10)
    c.setFillColor(MOSS)
    c.drawString(MARGEM, 58, legenda)
    rodape(c, numero)
    c.showPage()


def slide_duas_capturas(c, numero):
    fundo(c)
    titulo(c, "Metas e feed",
           "Meta anual com progresso e feed com postagens e curtidas.")
    for indice, (arquivo, titulo_texto) in enumerate([
        ("metas.png", "Metas"),
        ("feed.png", "Feed"),
    ]):
        x = MARGEM + indice * 432
        c.setFillColor(BRANCO)
        c.roundRect(x - 4, 76, 408, 350, 8, stroke=0, fill=1)
        caminho = IMAGENS / arquivo
        if caminho.exists():
            imagem(c, caminho, x, 100, 400, 300)
        c.setFillColor(STEEL)
        c.setFont("Helvetica-Bold", 12)
        c.drawString(x, 82, titulo_texto)
    rodape(c, numero)
    c.showPage()


def slide_testes(c, numero):
    fundo(c)
    titulo(c, "Testes e qualidade",
           "61 verificações automatizadas, lint e build sem erros.")
    c.setFillColor(CHARCOAL)
    c.roundRect(MARGEM, 320, 180, 120, 12, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 42)
    c.drawString(MARGEM + 20, 390, "61/61")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 12)
    c.drawString(MARGEM + 20, 355, "testes aprovados")
    c.drawString(MARGEM + 20, 337, "0 falhas")

    y = 380
    y = bullet(c, "10 arquivos: autenticação, biblioteca, leitura, metas, feed e API.", 270, y, 620)
    y = bullet(c, "Novos casos CT-30 a CT-51 cobrem as telas e rotas do complemento.", 270, y - 10, 620)
    y = bullet(c, "Fluxo validado no navegador com sessão real e API em memória.", 270, y - 10, 620)
    y = bullet(c, "CI no GitHub Actions: npm test + lint + build.", 270, y - 10, 620)

    c.setFillColor(BRANCO)
    c.roundRect(MARGEM, 120, 848, 150, 12, stroke=0, fill=1)
    c.setFillColor(STEEL)
    c.setFont("Helvetica-Bold", 14)
    c.drawString(MARGEM + 18, 246, "Cobertura do complemento")
    c.setFillColor(CHARCOAL)
    c.setFont("Helvetica", 11)
    linhas = [
        "CT-30 a CT-37: biblioteca, progresso, conclusão e estatísticas.",
        "CT-38 a CT-41: meta anual, progresso e validação.",
        "CT-42 a CT-45: feed, postagem e curtidas.",
        "CT-46 a CT-51: integração HTTP das novas rotas.",
    ]
    y = 222
    for linha in linhas:
        c.drawString(MARGEM + 18, y, "•")
        wrap(c, linha, MARGEM + 32, y, 790, tamanho=11, cor=CHARCOAL, entrelinha=14)
        y -= 26
    rodape(c, numero)
    c.showPage()


def slide_scrum(c, numero):
    fundo(c)
    titulo(c, "Scrum, evolução e limites",
           "8 sprints, backlog rastreável e um MVP demonstrável.")
    y = 385
    y = bullet(c, "Sprints 1–8: visão, requisitos, modelagem, refatoração, Repository, integração, testes e consolidação.", MARGEM, y, 820)
    y = bullet(c, "Complemento final: catálogo, biblioteca, leitura, metas, feed, perfil e 61 testes.", MARGEM, y - 10, 820)
    y = bullet(c, "GitHub Project com issues BR-01 a BR-37 e tags sprint-01..08 + versao-final.", MARGEM, y - 10, 820)
    y = bullet(c, "Limitações: memória volátil, sessão sem JWT, catálogo local, sem upload/cronômetro/emojis.", MARGEM, y - 10, 820)
    y = bullet(c, "Evolução: persistência em banco, autenticação por token, API externa e deploy público.", MARGEM, y - 10, 820)

    c.setFillColor(CHARCOAL)
    c.roundRect(MARGEM, 90, 848, 110, 12, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 15)
    c.drawString(MARGEM + 18, 170, "Entrega")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 11)
    c.drawString(MARGEM + 18, 146, "Repositório consolidado, documentação, slides, vídeo de até 10 min e tag versao-final.")
    c.drawString(MARGEM + 18, 124, "Execução local documentada no README (backend + frontend).")
    rodape(c, numero)
    c.showPage()


def slide_links(c, numero):
    c.setFillColor(CHARCOAL)
    c.rect(0, 0, LARGURA, ALTURA, stroke=0, fill=1)
    c.setFillColor(SKY)
    c.setFont("Helvetica-Bold", 34)
    c.drawString(MARGEM, 400, "BookRats")
    c.setFillColor(SAGE)
    c.setFont("Helvetica", 16)
    c.drawString(MARGEM, 370, "Obrigado!")
    c.setFont("Helvetica", 13)
    linhas = [
        "Repositório: github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats",
        "Projeto: github.com/users/alvaroXisto/projects/2/views/1",
        "Slides: docs/apresentacao/BookRats-slides.pdf",
        "Vídeo: docs/apresentacao/roteiro-video.md",
        "Tag final: versao-final",
    ]
    y = 300
    for linha in linhas:
        c.setFillColor(SKY)
        c.drawString(MARGEM, y, "•")
        wrap(c, linha, MARGEM + 18, y, 780, tamanho=13, cor=SAGE, entrelinha=18)
        y -= 38
    c.setFillColor(HexColor("#a8ad9a"))
    c.setFont("Helvetica", 10)
    c.drawString(MARGEM, 56, "Engenharia de Software — GCC188 — UFLA 2026/2")
    c.showPage()


def main():
    c = canvas.Canvas(str(SAIDA), pagesize=(LARGURA, ALTURA))
    c.setTitle("BookRats — Apresentação final")
    c.setAuthor("Equipe BookRats")

    slide_titulo(c)
    slide_problema(c, 2)
    slide_funcionalidades(c, 3)
    slide_arquitetura(c, 4)
    slide_requisitos(c, 5)
    slide_padroes(c, 6)
    slide_captura(c, 7, "login.png", "Demonstração — login",
                  "Autenticação com validação no cliente e no servidor.",
                  "Tela /login: credenciais, validação e integração com a API.")
    slide_captura(c, 8, "inicio.png", "Demonstração — painel",
                  "Visão consolidada de livros, páginas, meta e feed.",
                  "Tela /inicio: estatísticas, progresso e últimas postagens.")
    slide_captura(c, 9, "explorar.png", "Demonstração — explorar",
                  "Busca no catálogo e inclusão na biblioteca.",
                  "Tela /explorar: busca por título, autor, gênero ou sinopse.")
    slide_captura(c, 10, "biblioteca.png", "Demonstração — biblioteca",
                  "Status, progresso e registro de páginas/minutos.",
                  "Tela /biblioteca: Quero ler, Lendo e Lido com progresso.")
    slide_duas_capturas(c, 11)
    slide_testes(c, 12)
    slide_scrum(c, 13)
    slide_links(c, 14)

    c.save()
    print(f"Slides gerados em {SAIDA}")


if __name__ == "__main__":
    main()
