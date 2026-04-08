export const khmerDays = [
  'ថ្ងៃអាទិត្យ',
  'ថ្ងៃចន្ទ',
  'ថ្ងៃអង្គារ',
  'ថ្ងៃពុធ',
  'ថ្ងៃព្រហស្បតិ៍',
  'ថ្ងៃសុក្រ',
  'ថ្ងៃសៅរ៍',
]

export const khmerMonths = [
  'មករា',
  'កុម្ភៈ',
  'មិនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
]

export function toKhmerNumber(num: number | string): string {
  const khmerDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']

  return num
    .toString()
    .split('')
    .map((char) => {
      const index = Number(char)
      return Number.isNaN(index) ? char : khmerDigits[index]
    })
    .join('')
}

export function formatHospitalDate(date: Date, lang: string): string {
  const dayIndex = date.getDay()
  const day = date.getDate()
  const monthIndex = date.getMonth()
  const year = date.getFullYear()

  if (lang === 'kh') {
    return `${khmerDays[dayIndex]} ទី${toKhmerNumber(day)} ខែ${khmerMonths[monthIndex]} ឆ្នាំ${toKhmerNumber(year)}`
  }

  const enDay = date.toLocaleDateString('en-US', { weekday: 'long' })
  const enMonth = date.toLocaleDateString('en-US', { month: 'long' })

  return `${enDay} , ${day} , ${enMonth} , ${year}`
}

export function formatHospitalTime(date: Date, lang: string): string {
  const hours24 = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, '0')

  let hours12 = hours24 % 12
  if (hours12 === 0) hours12 = 12

  if (lang === 'kh') {
    let period = ''

    if (hours24 >= 0 && hours24 <= 4) {
      period = 'ទៀភ្លឺ'
    } else if (hours24 >= 5 && hours24 <= 11) {
      period = 'ព្រឹក'
    } else if (hours24 >= 12 && hours24 <= 14) {
      period = 'ថ្ងៃត្រង់'
    } else if (hours24 >= 15 && hours24 <= 17) {
      period = 'រសៀល'
    } else {
      period = 'យប់'
    }

    return `${toKhmerNumber(hours12)}:${toKhmerNumber(minutes)} ${period}`
  }

  const ampm = hours24 >= 12 ? 'PM' : 'AM'
  return `${hours12.toString().padStart(2, '0')}:${minutes} ${ampm}`
}