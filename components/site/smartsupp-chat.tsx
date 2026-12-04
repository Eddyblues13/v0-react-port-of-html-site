import Script from 'next/script'

const smartsuppKey = process.env.NEXT_PUBLIC_SMARTSUPP_KEY

const smartsuppLoader = `var _smartsupp = _smartsupp || {};
_smartsupp.key = ${JSON.stringify(smartsuppKey ?? '')};
window.smartsupp||(function(d) {
  var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
  s=d.getElementsByTagName('script')[0];c=d.createElement('script');
  c.type='text/javascript';c.charset='utf-8';c.async=true;
  c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
})(document);`

export function SmartsuppChat() {
  if (!smartsuppKey) return null

  return (
    <>
      <Script id="smartsupp-loader" strategy="afterInteractive">
        {smartsuppLoader}
      </Script>
      <noscript>
        Powered by{' '}
        <a href="https://www.smartsupp.com" target="_blank" rel="noopener noreferrer">
          Smartsupp
        </a>
      </noscript>
    </>
  )
}
