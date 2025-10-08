import * as React from 'react'

const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 32 32" {...props}>
    <path fill="#FF963C" d="M0 0h32v32H0z" opacity="0.01"></path>
    <path stroke="#FF963C" strokeWidth="3" d="m7 7 19 19M7 26 26 7"></path>
  </svg>
)

export default CloseIcon
