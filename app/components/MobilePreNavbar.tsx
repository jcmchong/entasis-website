import React from 'react'

const MobilePreNavbar = () => {
  return (
    <>
      <div className="flex bg-neutral-800 top-0 py-3 text-xs justify-between md:hidden">
        <div>
          <ul className="flex pl-4 gap-4 text-xs font-semibold">
            <li>
              <a href="/en" title="English">
                EN
              </a>
            </li>
            <li>
              <a href="/es" title="繁體中文">
                繁體中文
              </a>
            </li>
            <li>
              <a href="/cn" title="简体中文">
                简体中文
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
    
  )
}

export default MobilePreNavbar