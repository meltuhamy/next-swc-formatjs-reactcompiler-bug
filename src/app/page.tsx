"use client";

let config: { info: { x: string } | null } = { info: null };

export function setConfig(c: typeof config) {
  config = c;
}

function getParams() {
  const p: { x?: string } = {};
  if (config.info) {
    p.x = config.info.x;
  }
  return p;
}

function run() {
  console.log(getParams());
}

export default function Page() {
  return <div onClick={() => run()}>click</div>;
}
