"use client";
import { Power } from "lucide-react";

interface Props {
  type: string;
  progress: number;
  locale: string;
}

export default function Bsod({ type, progress, locale }: Props) {
  // Настройки текстов
  const content = {
    ru: {
      win10:
        "На вашем ПК возникла проблема, и его необходимо перезагрузить. Мы лишь собираем некоторые сведения об ошибке, а затем будет автоматически выполнена перезагрузка.",
      win11:
        "На вашем устройстве возникла проблема, и его необходимо перезагрузить. Мы лишь собираем некоторые сведения об ошибке, а затем вы сможете выполнить перезагрузку.",
      percent: locale === "ru" ? "завершено" : "complete",
      stopCode: locale === "ru" ? "Код остановки:" : "Stop code:",
    },
    en: {
      win10:
        "Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.",
      win11:
        "Your device ran into a problem and needs to restart. We're just collecting some error info, and then you can restart.",
      percent: "complete",
      stopCode: "Stop code:",
    },
  };

  const t = locale === "ru" ? content.ru : content.en;
  const isWin11 = type === "win11";
  const mainText = isWin11 ? t.win11 : t.win10;
  const stopCode = isWin11
    ? "SESSION1_INITIALIZATION_FAILED"
    : "CRITICAL_PROCESS_DIED";

  if (type === "win11" || type === "win10") {
    return (
      <div
        className={`w-full h-full ${isWin11 ? "bg-black" : "bg-[#0078d7]"} text-white select-none cursor-none overflow-hidden font-sans transition-colors duration-700`}
      >
        <div className="h-full flex flex-col justify-start pt-[10%] pl-[10%] pr-[10%]">
          {/* Смайлик */}
          <div className="text-[160px] font-light leading-none mb-10 tracking-tighter">
            :(
          </div>

          {/* Основной текст */}
          <div className="text-[32px] font-light leading-[1.3] max-w-[1000px] mb-12 tracking-tight">
            {mainText}
          </div>

          {/* Прогресс */}
          <div className="text-xl md:text-[32px] font-light mb-16">
            {progress}% {t.percent}
          </div>

          {/* Блок QR */}
          <div className="flex items-start gap-6">
            {/* КАРТИНКА QR-КОДА */}
            <div className="w-24 h-24 md:w-36 md:h-36 bg-white p-2 shrink-0 flex items-center justify-center">
              <img
                src="/effects/qr-code.png"
                alt="QR Code"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0"; // Скрыть если картинки нет
                }}
              />
            </div>

            <div className="text-[10px] md:text-[15px] font-light leading-[1.5] space-y-4 opacity-90">
              <p>
                {locale === "ru"
                  ? "Для получения дополнительных сведений об этой проблеме и возможных способах ее решения посетите"
                  : "For more information about this issue and possible fixes, visit"}
                <span className="block underline decoration-1 underline-offset-2">
                  https://www.windows.com/stopcode
                </span>
              </p>
              <p>
                {locale === "ru"
                  ? "При обращении в службу поддержки предоставьте следующие данные:"
                  : "If you call a support person, give them this info:"}
                <span className="block mt-1 uppercase font-normal">
                  {t.stopCode} {stopCode}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "win7") {
    return (
      <div
        className="w-full h-full bg-[#0000aa] select-none cursor-none overflow-hidden flex p-[4%] text-[#ffffff]"
        style={{
          // Принудительно устанавливаем Lucida Console
          fontFamily: '"Lucida Console", Monaco, monospace',
          letterSpacing: "-0.02em",
        }}
      >
        <div className="text-[20px] leading-[1.1] max-w-[1600px] w-full">
          {/* Заголовок (Смешанный регистр) */}
          <p className="mb-10">
            A problem has been detected and windows has been shut down to
            prevent damage to your computer.
          </p>

          {/* Код ошибки (ВЕРХНИЙ РЕГИСТР) */}
          <p className="mb-10 uppercase">DRIVER_POWER_STATE_FAILURE</p>

          {/* Инструкции (Смешанный регистр) */}
          <p className="mb-8">
            If this is the first time you've seen this stop error screen,
            restart your computer. If this screen appears again, follow these
            steps:
          </p>

          <p className="mb-8">
            Check to make sure any new hardware or software is properly
            installed. If this is a new installation, ask your hardware or
            software manufacturer for any windows updates you might need.
          </p>

          <p className="mb-10">
            If problems continue, disable or remove any newly installed hardware
            or software. Disable BIOS memory options such as caching or
            shadowing. If you need to use Safe Mode to remove or disable
            components, restart your computer, press F8 to select Advanced
            startup options, and then select Safe Mode.
          </p>

          {/* Техническая инфа (Верхний регистр) */}
          <div className="space-y-4 uppercase">
            <p>Technical information:</p>
            <p className="mb-12">
              *** STOP: 0x0000009F (0x0000000000000003, 0xFFFFFA800CA8DE30,
              0xFFFFF80004D383D8, 0xFFFFFA8015CC58F0)
            </p>
          </div>

          {/* Секция Crash Dump (Смешанный регистр с точками) */}
          <div className="mt-12 space-y-2">
            {progress > 10 && <p>Collecting data for crash dump . . .</p>}
            {progress > 40 && <p>Initializing disk for crash dump . . .</p>}
            {progress > 70 && <p>Physical memory dump complete.</p>}
            {progress > 90 && (
              <p>
                Contact your system admin or technical support group for further
                assistance.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. macOS (Kernel Panic)
  if (type === "macos") {
    return (
      <div className="w-full h-full bg-[#1a1a1a] text-white select-none cursor-none overflow-hidden font-sans flex items-center justify-center p-10">
        <div className="relative max-w-4xl w-full flex flex-col items-center">
          {/* Огромная иконка Power на фоне (очень слабая прозрачность) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
            <Power size={520} strokeWidth={1} />
          </div>

          {/* Контент с текстом */}
          <div className="relative z-10 space-y-10 text-center max-w-[90%]">
            {/* Английский */}
            <p className="text-[22px] md:text-[25px] leading-[1.1] font-normal tracking-tight">
              You need to restart your computer. Hold down the Power
              <br />
              button for several seconds or press the Restart button.
            </p>

            {/* Французский */}
            <p className="text-[22px] md:text-[25px] leading-[1.1] font-normal tracking-tight">
              Veuillez redémarrer votre ordinateur. Maintenez la touche
              <br />
              de démarrage enfoncée pendant plusieurs secondes ou bien
              <br />
              appuyez sur le bouton de réinitialisation.
            </p>

            {/* Немецкий */}
            <p className="text-[22px] md:text-[25px] leading-[1.1] font-normal tracking-tight">
              Sie müssen Ihren Computer neu starten. Halten Sie dazu
              <br />
              die Einschalttaste einige Sekunden gedrückt oder drücken
              <br />
              Sie die Neustart-Taste.
            </p>

            {/* Польский (как на скрине) */}
            <p className="text-[22px] md:text-[25px] leading-[1.1] font-normal tracking-tight">
              Musisz zrestartować swój komputer. Wciśnij i przytrzymaj
              <br />
              przez kilka sekund przycisk Power lub wciśnij Restart.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Отрисовка других типов (win7, macos...)
  return <div className="bg-black w-full h-full" />;
}
