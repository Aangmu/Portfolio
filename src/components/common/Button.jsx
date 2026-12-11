// Button.jsx – one button style for the whole site.
//
// If you give it an href it becomes a link (<a>), otherwise a <button>.
// Props:
//   href     – where the link goes (optional)
//   variant  – 'solid' (dark green) or 'outline'
//   icon     – an icon component to show before the text (optional)
//   children – the button text
//   ...rest  – anything else (onClick, type, aria-label…) is passed through

function Button({ href, variant = 'solid', icon: Icon, children, ...rest }) {
  const className = `button button--${variant}`
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </>
  )

  if (href) {
    // External links open in a new tab; rel="noreferrer" is a safety measure.
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer" {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button className={className} type="button" {...rest}>
      {content}
    </button>
  )
}

export default Button
