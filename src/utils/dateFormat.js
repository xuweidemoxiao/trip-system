import dayjs from 'dayjs'

export const dateFormat = (date, format) => {
    return dayjs(date).format(format)
}

export const nextDateFormat = (date, format) => {
    return dayjs(date.getTime()+1000*60*60*24*1).format(format)
}
 