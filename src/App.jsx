import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function App() {
  // const [count, setCount] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [translatedText, setTranslatedText] = useState("");

  const {
    transcript,
    listening,
    browserSupportsSpeechRecognition,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    try {
      console.log("Speech Recognition API is supported in this browser.");
    } catch (error) {
      if (!browserSupportsSpeechRecognition) {
        console.error(
          "Speech Recognition API is not supported in this browser.",
          error
        );
      }
    }
  }, [browserSupportsSpeechRecognition]);

  useEffect(() => {
    if (transcript.trim() !== "") {
      fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          transcript
        )}&langpair=hi|en`
      )
        .then((res) => res.json())
        .then((data) => {
          setTranslatedText(data.responseData.translatedText);
        })
        .catch((err) => console.error("Translation Error:", err));
    }
  }, [transcript]);

  const handlespeech = () => {
    const result = SpeechRecognition.startListening({
      continuous: true,
      language: "hi-IN",
    });
    return result;
  };
  return (
    <>
      <div className="h-fit w-full bg-gray-800 text-white">
        <div className="flex items-center justify-center flex-col h-20 w-full border-b-2 border-white">
          <h1 className="font-semibold  text-2xl">AI Speech Recognition</h1>
        </div>
      </div>
      <div id="body" className="w-full min-h-screen bg-gray-500 overflow-y-hidden">
        <div className="w-full flex flex-col md:flex-row items-center justify-evenly p-4 md:p-10 gap-4">
          <div className="w-full max-w-xs flex flex-col">
            <p className="pl-2 pr-2 text-base sm:text-lg text-gray-200 ">
              Hindi Transcript:
            </p>
            <textarea
              value={transcript}
              readOnly
              className="w-full h-24 p-2 m-2 border border-gray-300 rounded-md bg-gray-100 text-black "
            />
          </div>
          <div className="w-full max-w-xs flex flex-col">
            <p className="pl-2 pr-2 text-base sm:text-lg text-gray-200">
              English Translation:
            </p>
            <textarea
              value={translatedText}
              readOnly
              className="w-full h-24 p-2 m-2 border border-gray-300 rounded-md bg-gray-100 text-black "
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-evenly w-full p-4 md:p-10 gap-4">
          <button
            onClick={handlespeech}
            className="bg-blue-500 text-white px-4 py-2 rounded-md 
            shadow-blue-500/50 animation-shadow drop-shadow-lg
            hover:bg-blue-800 transition duration-300 w-fit md:w-auto"
          >
            {listening ? "Listening..." : "Start Listening"}
          </button>
          <button
            onClick={SpeechRecognition.stopListening}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition duration-300
            drop-shadow-lg shadown-green-500/50 animation-shadow
            w-fit md:w-auto"
          >
            Stop Listening
          </button>
          <button
            onClick={resetTranscript}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-300 
            drop-shadow-lg shadow-red-500/50 animation-shadow
            w-fit md:w-auto"
          >
            Reset
          </button>
          <p className="mt-2 md:mt-0 
            shadow-black/50 animation-shadow text-lg font-medium
          ">Microphone : {listening ? "On " : "Off"}</p>
        </div>
      </div>
    </>
  );
}

export default App;
