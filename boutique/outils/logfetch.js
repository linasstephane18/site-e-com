const f=globalThis.fetch;globalThis.fetch=async(u,o)=>{try{return await f(u,o)}catch(e){console.error('FETCHFAIL',String(u&&u.url||u),e.cause&&(e.cause.code||e.cause.message));throw e}};
