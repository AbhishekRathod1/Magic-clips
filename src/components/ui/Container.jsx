export default function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return <Tag className={`mx-auto w-full min-w-0 max-w-7xl px-5 sm:px-10 lg:px-16 ${className}`} {...props}>{children}</Tag>;
}
