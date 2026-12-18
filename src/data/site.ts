export interface VellumFolderDef {
  id: 're-malware' | 'hacking-hw' | 'tools-sys';
  theme: 'peach' | 'mint' | 'smoke';
  badge: string;
  name: string;
  sub: string;
}

export const SITE = {
  handle: '0xNIGHTHAWK',
  title: '0xNIGHTHAWK // Research Repository',
  description:
    'Personal notes on reverse engineering, hacking, malware analysis, hardware hacking, tools, and systems internals.',
  url: 'https://nighthawkk.github.io',
  author: 'nighthawkk',
  pgp: '4F9A 8C11 E02B 9912 77AC',
  disciplines: 'REV-ENG / HACKING / MALWARE / HARDWARE / TOOLS / SYSTEMS',
  statusText: 'LATEST WRITE-UP: DOC-003 // JNISLEUTH-MCP (ARM64 JNI)',
  links: {
    github: 'https://github.com/nighthawkk',
    x: 'https://x.com/nighthawk',
  },
};

export const VELLUM_FOLDERS: VellumFolderDef[] = [
  {
    id: 're-malware',
    theme: 'peach',
    badge: 'REV-ENG & MALWARE',
    name: 'Binary & Malware',
    sub: 'Unpacking, Ghidra/IDA & Deobfuscation',
  },
  {
    id: 'hacking-hw',
    theme: 'mint',
    badge: 'HACKING & HW',
    name: 'OffSec & Hardware',
    sub: 'Pentesting, CTFs, UART & IoT Firmware',
  },
  {
    id: 'tools-sys',
    theme: 'smoke',
    badge: 'TOOLS & SYSTEMS',
    name: 'Tools & Internals',
    sub: 'Scripts, Linux Internals & Tech Notes',
  },
];
