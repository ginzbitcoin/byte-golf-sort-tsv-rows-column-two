const{readdirSync:R,readFileSync:F,writeFileSync:W}=require('fs')
f=R('/input')[0]
r=(''+F('/input/'+f)).split(`
`);r.pop()
W('/output/'+f.slice(0,-2)+'out',r.map(x=>[x.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0)),x]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]).join(`
`)+`
`)
