export const cn = (...classes: Array<string | undefined | false>): string =>
  classes.filter(Boolean).join(' ')
