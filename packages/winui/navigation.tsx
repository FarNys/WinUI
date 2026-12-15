'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { UrlObject } from 'node:url'
import type { ComponentPropsWithRef } from 'react'

type NextLinkProps = ComponentPropsWithRef<typeof NextLink>
export type To = string | UrlObject
type LinkProps = Omit<NextLinkProps, 'href' | 'legacyBehavior' | 'passHref'> & { to: To }

export function Link({ to, ...props }: LinkProps) {
  return <NextLink {...props} href={to as NextLinkProps['href']} />
}

// oxlint-disable-next-line react/only-export-components -- Shared routing API for the copied components.
export function useLocation() {
  const pathname = usePathname() ?? '/'
  return { pathname, key: pathname }
}

export type NavLinkProps = LinkProps & {
  end?: boolean
  caseSensitive?: boolean
}

function isActiveLink(to: To, pathname: string, end: boolean, caseSensitive: boolean) {
  if (typeof to === 'object' && (to.protocol || to.host || to.hostname)) return false

  const href = typeof to === 'string' ? to : (to.pathname ?? '')
  if (/^(?:[a-z][a-z0-9+.-]*:|[/\\]{2})/i.test(href)) return false

  const current = new URL(pathname, 'https://winui.invalid')
  const destination = new URL(href, current)
  const normalize = (path: string) => (caseSensitive ? path : path.toLowerCase()).replace(/\/+$/, '') || '/'
  const targetPath = normalize(destination.pathname)
  const currentPath = normalize(current.pathname)

  return currentPath === targetPath ||
    (!end && targetPath !== '/' && currentPath.startsWith(targetPath + '/'))
}

export function NavLink({ to, end = false, caseSensitive = false, 'aria-current': ariaCurrent = 'page', ...props }: NavLinkProps) {
  const { pathname } = useLocation()
  const active = isActiveLink(to, pathname, end, caseSensitive)
  return <Link {...props} to={to} aria-current={active ? ariaCurrent : undefined} />
}
