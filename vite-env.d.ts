/// <reference types="vite/client" />

// Memberitahu TypeScript bahwa file .css adalah modul yang valid
declare module '*.css' {
    const content: string;
    export default content;
}

// Memberitahu TypeScript bahwa file gambar adalah modul yang valid
declare module '*.svg' {
    const content: string;
    export default content;
}
declare module '*.png' {
    const content: string;
    export default content;
}
declare module '*.jpg' {
    const content: string;
    export default content;
}