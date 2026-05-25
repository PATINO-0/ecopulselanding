"use client";

import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

const DEFAULT_DOWNLOAD_URL =
  "https://drive.google.com/file/d/1AngrsIpMWhFjmtal7mqraMSXvUX2iFZb/view?usp=sharing";

export default function DownloadLanding() {
  const downloadUrl =
    process.env.NEXT_PUBLIC_ECOPULSE_DOWNLOAD_URL ?? DEFAULT_DOWNLOAD_URL;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07111f] px-5 py-6 text-white sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#1f908955_0%,transparent_38%),radial-gradient(circle_at_bottom,#0f4c5c55_0%,transparent_42%)]" />
      <div className="absolute left-1/2 top-12 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#36d6c9]/20 blur-3xl" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#36d6c9]/40 bg-[#0b1b2a]/80 shadow-[0_0_35px_rgba(54,214,201,0.2)]">
            <Image
              src="/app_icon.png"
              alt="Logo de EcoPulse"
              width={34}
              height={34}
              priority
              className="rounded-xl"
            />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-[#36d6c9]">
              ECOPULSE
            </p>
            <p className="text-xs text-slate-400">Conducción eficiente</p>
          </div>
        </div>

        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-[#36d6c9]/40 px-5 py-2 text-sm font-semibold text-[#bdfcf6] transition hover:border-[#36d6c9] hover:bg-[#36d6c9]/10 sm:inline-flex"
        >
          Descargar
        </a>
      </header>

      <section className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-6xl flex-col items-center justify-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#36d6c9]/30 bg-[#0b1b2a]/70 px-4 py-2 text-xs font-medium text-[#bdfcf6] shadow-lg backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#36d6c9] shadow-[0_0_18px_#36d6c9]" />
          Disponible para prueba
        </div>

        <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
          ECOPULSE
        </h1>

        <p className="mt-5 max-w-2xl text-balance text-lg font-medium text-slate-300 sm:text-xl">
          Prueba ahora y empieza a ahorrar combustible.
        </p>

        <div className="mt-10 w-full max-w-md rounded-[2rem] border border-[#36d6c9]/25 bg-[#0b1b2a]/75 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-7">
          <div className="rounded-[1.5rem] border border-white/10 bg-white p-4 shadow-inner">
            <QRCodeSVG
              value={downloadUrl}
              size={260}
              level="H"
              includeMargin
              bgColor="#ffffff"
              fgColor="#07111f"
              imageSettings={{
                src: "/app_icon.png",
                height: 46,
                width: 46,
                excavate: true,
              }}
              className="mx-auto h-auto w-full max-w-[260px]"
            />
          </div>

          <div className="mt-6 space-y-2">
            <h2 className="text-xl font-bold text-white">
              Escanea el código QR
            </h2>
            <p className="text-sm leading-6 text-slate-400">
              Abre la cámara de tu celular, escanea el QR y accede a la descarga
              de EcoPulse.
            </p>
          </div>

          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-[#36d6c9] px-6 py-4 text-base font-black text-[#07111f] shadow-[0_18px_45px_rgba(54,214,201,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#51efe2] active:translate-y-0"
          >
            Descargar manualmente
          </a>
        </div>

        <p className="mt-8 max-w-xl text-sm leading-6 text-slate-500">
          EcoPulse te ayuda a conducir de forma más eficiente, reducir hábitos de
          consumo innecesario y monitorear tus recorridos desde el celular.
        </p>
      </section>
    </main>
  );
}