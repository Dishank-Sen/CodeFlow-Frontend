import { useState, useEffect } from "react";

const demoSteps = [
  {
    explanation: "Initialize CodeFlow in your project",
    command: "$ codeflow init",
    output: "Initializing CodeFlow in current directory...\nProject initialized successfully!"
  },
  {
    explanation: "Start monitoring file changes",
    command: "$ codeflow start",
    output: "Watching for file changes...\nReady to track your project!"
  },
  {
    explanation: "Create a new file and see it tracked",
    command: "echo 'hello world' > hello.txt",
    output: "Detected: create hello.txt\nTimeline updated at 2026-01-14 10:30:15"
  },
  {
    explanation: "Modify the file",
    command: "echo 'updated content' >> hello.txt",
    output: "Detected: write hello.txt\nTimeline updated at 2026-01-14 10:30:30"
  },
  {
    explanation: "Rename the file",
    command: "mv hello.txt greeting.txt",
    output: "Detected: rename hello.txt -> greeting.txt\nTimeline updated at 2026-01-14 10:30:45"
  }
];

export default function DemoPanel() {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const step = demoSteps[currentStep];
    setIsTyping(true);
    setDisplayedText("");

    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < step.output.length) {
        setDisplayedText(step.output.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => {
          setCurrentStep((prev) => (prev + 1) % demoSteps.length);
        }, 2000);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentStep]);

  const currentStepData = demoSteps[currentStep];

  return (
    <section className="py-20 px-6 bg-gray-950 text-white font-vt323">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-white font-vt323">See it in action</h2>
          <p className="text-gray-400 font-vt323">Watch how CodeFlow tracks your file changes in real-time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Explanation */}
          <div className="space-y-6">
            <div className="text-lg font-semibold text-blue-400 font-vt323">
              Step {currentStep + 1} of {demoSteps.length}
            </div>
            <h3 className="text-2xl font-bold font-vt323">{currentStepData.explanation}</h3>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 font-vt323 text-sm">
              <div className="text-green-400">{currentStepData.command}</div>
            </div>
          </div>

          {/* Right: Terminal */}
          <div className="bg-gray-950 border border-gray-700 rounded-lg p-6 font-vt323 text-sm">
            <div className="text-green-400 mb-4">$ {currentStepData.command}</div>
            <div className="text-gray-300 whitespace-pre-line">
              {displayedText}
              {isTyping && <span className="animate-pulse">|</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}