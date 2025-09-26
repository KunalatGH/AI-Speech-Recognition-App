# AI Speech Recognition App 🎤

A real-time speech recognition application that converts Hindi speech to text and translates it to English using modern web technologies.

## 🌟 Features

- **Real-time Speech Recognition**: Converts Hindi speech to text in real-time
- **Automatic Translation**: Translates Hindi text to English instantly
- **Modern UI**: Clean, responsive design built with Tailwind CSS
- **Voice Controls**: Start, stop, and reset functionality
- **Browser-based**: No additional software installation required
- **Continuous Listening**: Supports continuous speech recognition

## 🚀 Tech Stack

- **Frontend**: React 19.1.1 + Vite
- **Speech Recognition**: Web Speech API via `react-speech-recognition`
- **Translation**: MyMemory Translation API
- **Styling**: Tailwind CSS 4.1.11
- **Build Tool**: Vite 7.1.0

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Modern web browser with Speech Recognition API support (Chrome recommended)
- Microphone access permission

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KunalGH/AI-Speech-Recognition-App.git
   cd AI-Speech-Recognition-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - Allow microphone access when prompted

## 🎯 Usage

1. **Start Listening**: Click the "Start Listening" button to begin speech recognition
2. **Speak in Hindi**: The app will capture and transcribe your Hindi speech
3. **View Translation**: English translation appears automatically in the right panel
4. **Control Recording**: Use "Stop Listening" to pause or "Reset" to clear text
5. **Monitor Status**: Check microphone status indicator

## 📁 Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Tailwind CSS imports
├── index.css        # Global styles
├── main.jsx         # React entry point
└── assets/          # Static assets
public/              # Public assets
├── vite.svg         # Vite logo
└── index.html       # HTML template
```

## 🔧 Configuration

### Language Settings
Currently configured for:
- **Input Language**: Hindi (hi-IN)
- **Output Language**: English (en)

To change languages, modify the `language` parameter in `App.jsx`:
```javascript
SpeechRecognition.startListening({
  continuous: true,
  language: "hi-IN", // Change this for different input languages
});
```

### Translation API
The app uses MyMemory Translation API. To change translation services, modify the fetch URL in `App.jsx`.

## 📱 Responsive Design

- **Mobile-first**: Optimized for mobile devices
- **Tablet Support**: Adapts to tablet screen sizes  
- **Desktop**: Full desktop experience with enhanced layout

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔒 Privacy & Security

- **Local Processing**: Speech recognition happens in your browser
- **API Translation**: Text is sent to MyMemory API for translation
- **No Data Storage**: No speech data is permanently stored
- **Secure Connection**: All API calls use HTTPS

## 🐛 Troubleshooting

### Common Issues

**Microphone not working:**
- Ensure browser has microphone permissions
- Check if microphone is being used by other applications
- Try refreshing the page and granting permissions again

**Speech not recognized:**
- Speak clearly and at moderate pace
- Ensure you're speaking in Hindi
- Check microphone volume levels
- Try using Chrome for better compatibility

**Translation not working:**
- Check internet connection
- Verify MyMemory API is accessible
- Look for CORS errors in browser console

## 📈 Future Enhancements

- [ ] Support for multiple input languages
- [ ] Voice synthesis for translated text
- [ ] Offline translation capabilities
- [ ] Text export functionality
- [ ] Translation history
- [ ] Custom vocabulary support
- [ ] Integration with other translation services

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Kunal Gola**
- GitHub: [@KunalGH](https://github.com/KunalGH)

## 🙏 Acknowledgments

- [React Speech Recognition](https://github.com/JamesBrill/react-speech-recognition) for speech recognition capabilities
- [MyMemory Translation API](https://mymemory.translated.net/) for translation services
- [Tailwind CSS](https://tailwindcss.com/) for styling framework
- [Vite](https://vitejs.dev/) for build tooling


Made with ❤️ using React + Vite