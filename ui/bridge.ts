export type State = {
  error?: string
  auv: boolean, action: string, status: Record<string,string>
  camera: string, seabed: boolean, seabedError: string, triangles: string
  speed: number, velocity: number, water: number, flow: number, heading: number
  targetHeading: number, depth: number, minDepth: number, maxDepth: number
  x: number, y: number, yaw: number, walls: string[]
  recording: boolean, playing: boolean, review: boolean, dirty: boolean
  ms: number, end: number, samples: number
  log: string[], events: {label:string, value:string}[], series: [number,number,number][]
}
export type Prompt = {title: string, text: string, mode: string}
type Signal = { connect: (f:(msg:string)=>void)=>void }
type Link = {state:Signal, prompt:Signal, receive:(msg:string)=>void}
declare const qt: {webChannelTransport:unknown}
declare class QWebChannel {
  constructor(transport:unknown, done:(channel:{objects:{station:Link}})=>void)
}
let link:Link, current:State
export function send(name:string, value:unknown=null) {
  link.receive(JSON.stringify([name, value, current?.auv]))
}
export function connect(render:(state:State)=>void, ask:(p:Prompt)=>void) {
  new QWebChannel(qt.webChannelTransport, channel=>{
    link=channel.objects.station
    link.state.connect(data=>{
      current={...current,...JSON.parse(data)}
      render(current)
    })
    link.prompt.connect(data=>ask(JSON.parse(data)))
    send('ready')
  })
}

export function clock(ms:number) {
  return [Math.floor(ms/60000),Math.floor(ms/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')+'.'+Math.floor(ms%1000/100)
}
