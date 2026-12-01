export function formatarData(iso) {
  if (!iso) {
    return ''
  }

  const data = new Date(iso)

  if (Number.isNaN(data.getTime())) {
    return ''
  }

  return data.toLocaleDateString('pt-BR')
}

export function tempoRelativo(iso) {
  if (!iso) {
    return ''
  }

  const data = new Date(iso)

  if (Number.isNaN(data.getTime())) {
    return ''
  }

  const diferenca = Date.now() - data.getTime()
  const minutos = Math.floor(diferenca / 60000)

  if (minutos < 1) {
    return 'agora'
  }

  if (minutos < 60) {
    return `há ${minutos} min`
  }

  const horas = Math.floor(minutos / 60)

  if (horas < 24) {
    return `há ${horas} h`
  }

  const dias = Math.floor(horas / 24)

  if (dias < 7) {
    return `há ${dias} ${dias === 1 ? 'dia' : 'dias'}`
  }

  return formatarData(iso)
}
