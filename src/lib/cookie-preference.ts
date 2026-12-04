export const PREFERENCE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export function setPreferenceCookie(key: string, value: string) {
  if (typeof window === "undefined") return
  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${PREFERENCE_COOKIE_MAX_AGE}; SameSite=Lax`
}

export function parsePreferenceCookies(
  cookieHeader: string | null,
): Record<string, string> {
  if (!cookieHeader) return {}

  const pairs: Record<string, string> = {}
  cookieHeader.split(";").forEach((entry) => {
    const eq = entry.indexOf("=")
    if (eq > 0) {
      try {
        pairs[entry.substring(0, eq).trim()] = decodeURIComponent(
          entry.substring(eq + 1).trim(),
        )
      } catch {
        // Ignore only the malformed pair so unrelated preferences still load.
      }
    }
  })
  return pairs
}

export function createPreferenceMigrationScript() {
  return `(function(){try{var parseCookies=function(){var result={};document.cookie.split(';').forEach(function(entry){var eq=entry.indexOf('=');if(eq<=0)return;try{result[entry.slice(0,eq).trim()]=decodeURIComponent(entry.slice(eq+1).trim());}catch(e){}});return result;};var cookies=parseCookies();var written={};var setCookie=function(key,value){if(Object.prototype.hasOwnProperty.call(cookies,key))return;document.cookie=key+'='+encodeURIComponent(value)+'; path=/; max-age=${PREFERENCE_COOKIE_MAX_AGE}; SameSite=Lax';written[key]=value;};if(!Object.prototype.hasOwnProperty.call(cookies,'theme')){var themeRaw=window.localStorage.getItem('TANSHIP-ui-theme');var theme=null;if(themeRaw==='light'||themeRaw==='dark'||themeRaw==='system'){theme=themeRaw;}else if(themeRaw){try{var themeConfig=JSON.parse(themeRaw);if(themeConfig&&(themeConfig.themeMode==='light'||themeConfig.themeMode==='dark'||themeConfig.themeMode==='system'))theme=themeConfig.themeMode;}catch(e){}}if(theme)setCookie('theme',theme);}if(!Object.prototype.hasOwnProperty.call(cookies,'dashboard-layout-config')){var layoutRaw=window.localStorage.getItem('dashboard-layout-config');if(layoutRaw){try{var layout=JSON.parse(layoutRaw);var keys=layout&&typeof layout==='object'&&!Array.isArray(layout)?Object.keys(layout):[];if(keys.length===3&&(layout.variant==='sidebar'||layout.variant==='floating'||layout.variant==='inset')&&(layout.collapsible==='offcanvas'||layout.collapsible==='icon')&&(layout.side==='left'||layout.side==='right'))setCookie('dashboard-layout-config',JSON.stringify(layout));}catch(e){}}}var names=Object.keys(written);if(names.length===0)return;var current=parseCookies();for(var i=0;i<names.length;i+=1){var name=names[i];if(current[name]!==written[name])return;}window.location.reload();}catch(e){}})();`
}
