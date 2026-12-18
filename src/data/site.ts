export interface ResearchTrackDef {
  id: 're-malware' | 'hacking-hw' | 'tools-sys';
  num: string;
  filter: 'REV-ENG' | 'HACKING' | 'SYSTEMS';
  badge: string;
  name: string;
  sub: string;
}

export interface OpenSourceToolDef {
  name: string;
  tag: string;
  desc: string;
  url: string;
}

export interface ResearchLabDef {
  name: string;
  tag: string;
  desc: string;
  url: string;
}

export const SITE = {
  handle: '0xNIGHTHAWK',
  title: '0xNIGHTHAWK // Research Monograph',
  description:
    'Personal notes on reverse engineering, hacking, malware analysis, hardware hacking, tools, and systems internals.',
  tagline:
    'Independent research in Android internals, native reverse engineering, and adversarial systems security.',
  edition: 'VOL. 01 // ARCHIVE',
  url: 'https://nighthawkk.github.io',
  author: 'nighthawkk',
  fullName: 'Aman Kumar',
  role: 'Security Engineer @ Google',
  avatar: '/images/avatar.jpg',
  pgp: '4F9A 8C11 E02B 9912 77AC',
  disciplines: 'REV-ENG / HACKING / MALWARE / HARDWARE / TOOLS / SYSTEMS',
  statusText: 'LATEST WRITE-UP: DOC-003 // JNISLEUTH-MCP (ARM64 JNI)',
  links: {
    github: 'https://github.com/nighthawkk',
    x: 'https://x.com/Nighthawk0110',
    linkedin: 'https://www.linkedin.com/in/nighthawkk/',
  },
};

export const RESEARCH_TRACKS: ResearchTrackDef[] = [
  {
    id: 're-malware',
    num: '01',
    filter: 'REV-ENG',
    badge: 'REV-ENG & MALWARE',
    name: 'Binary & Malware',
    sub: 'Unpacking, Ghidra/IDA, JNI reconstruction & OLLVM deobfuscation.',
  },
  {
    id: 'hacking-hw',
    num: '02',
    filter: 'HACKING',
    badge: 'HACKING & HW',
    name: 'OffSec & Hardware',
    sub: 'Redaction forensics, pentesting, CTFs, UART & IoT firmware.',
  },
  {
    id: 'tools-sys',
    num: '03',
    filter: 'SYSTEMS',
    badge: 'TOOLS & SYSTEMS',
    name: 'Tools & Internals',
    sub: 'Distributed systems, Linux internals, automation & engineering notes.',
  },
];

export const OPEN_SOURCE_TOOLS: OpenSourceToolDef[] = [
  {
    name: 'JNISleuth-MCP',
    tag: 'ARM64 / MCP',
    desc: 'Stripped .so RegisterNatives recovery, OLLVM BR X8 patcher & Jadx/Ghidra/IDA bridge.',
    url: 'https://github.com/nighthawkk/JNISleuth-MCP',
  },
  {
    name: 'SEGraph-Android',
    tag: 'SELinux / IPC',
    desc: 'Graph pathfinder across SELinux policies, Binder IPC, ioctls & mount namespaces.',
    url: 'https://github.com/nighthawkk/SEGraph-Android',
  },
  {
    name: 'AudioServer-Voip-Recorder',
    tag: 'Dobby / Hook',
    desc: 'Android 14 real-time VoIP audio capture research PoC via libaudioflinger.so hooking.',
    url: 'https://github.com/nighthawkk/AudioServer-Voip-Recorder',
  },
  {
    name: 'triagedeck',
    tag: 'SOC / MV3',
    desc: 'Local-first Chrome Side Panel workbench for IOC extraction, PowerShell decode & header forensics.',
    url: 'https://github.com/nighthawkk/triagedeck',
  },
  {
    name: 'pyChainedProxy',
    tag: 'Network / Proxy',
    desc: 'Chained proxy utility for multi-hop traffic routing and security testing.',
    url: 'https://github.com/nighthawkk/pyChainedProxy',
  },
];

export const RESEARCH_LABS: ResearchLabDef[] = [
  {
    name: 'nothing-is-safe',
    tag: 'Research Suite',
    desc: 'Reproducible labs reversing "irreversible & safe" myths: visual redaction, crypto/traffic side-channels & binary ghosts.',
    url: 'https://github.com/nighthawkk/nothing-is-safe',
  },
  {
    name: 'android-under-the-hood',
    tag: '144 Modules',
    desc: 'Interactive 3D Atlas & Manga covering Android 14–16 internals, security research & Perfetto.',
    url: 'https://github.com/nighthawkk/android-under-the-hood',
  },
  {
    name: 'Binary-Kernel-Android-Exploitation-Roadmap',
    tag: 'Curriculum',
    desc: 'Hands-on roadmap and QEMU lab curriculum for binary, Android, and Linux kernel exploitation.',
    url: 'https://github.com/nighthawkk/Binary-Kernel-Android-Exploitation-Roadmap',
  },
];
