'use client'

import { useState, useEffect, useCallback } from 'react'

// Types
interface Exercise {
  id: number
  type: 'count' | 'add' | 'subtract' | 'shape' | 'multiply' | 'fraction'
  question: string
  visualItems?: number
  visualItems2?: number
  options?: number[]
  correctAnswer: number | string
  hint?: string
}

interface Lesson {
  id: number
  title: string
  description: string
  ageRange: string
  image: string
  color: string
  exercises: Exercise[]
  completed: boolean
  stars: number
}

// Confetti Component
const Confetti = ({ show }: { show: boolean }) => {
  if (!show) return null
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${1 + Math.random()}s`,
          }}
        >
          <span className="text-2xl">
            {['🌟', '⭐', '✨', '🎉', '🎊', '💫', '🥳'][Math.floor(Math.random() * 7)]}
          </span>
        </div>
      ))}
    </div>
  )
}

// Star Rating Component
const StarRating = ({ stars, maxStars = 3 }: { stars: number; maxStars?: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: maxStars }).map((_, i) => (
      <span key={i} className={`text-2xl ${i < stars ? 'animate-pulse' : 'opacity-30'}`}>
        {i < stars ? '⭐' : '☆'}
      </span>
    ))}
  </div>
)

// Progress Bar Component
const ProgressBar = ({ progress, color }: { progress: number; color: string }) => (
  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
    <div
      className={`h-full ${color} transition-all duration-500 ease-out rounded-full`}
      style={{ width: `${progress}%` }}
    />
  </div>
)

// Visual Counting Exercise
const CountingExercise = ({ count, color = 'bg-yellow-400' }: { count: number; color?: string }) => (
  <div className="flex flex-wrap justify-center gap-2 p-4 max-w-md mx-auto">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className={`w-12 h-12 ${color} rounded-full flex items-center justify-center text-2xl animate-pop shadow-lg`}
        style={{ animationDelay: `${i * 0.1}s` }}
      >
        🍎
      </div>
    ))}
  </div>
)

// Addition Visual Exercise
const AdditionExercise = ({ num1, num2 }: { num1: number; num2: number }) => (
  <div className="flex flex-wrap justify-center items-center gap-2 p-4">
    <div className="flex flex-wrap justify-center gap-1 max-w-32">
      {Array.from({ length: num1 }).map((_, i) => (
        <div key={`a${i}`} className="w-10 h-10 bg-red-400 rounded-lg flex items-center justify-center text-xl animate-pop shadow-md" style={{ animationDelay: `${i * 0.05}s` }}>
          🍎
        </div>
      ))}
    </div>
    <span className="text-4xl font-bold text-blue-600">+</span>
    <div className="flex flex-wrap justify-center gap-1 max-w-32">
      {Array.from({ length: num2 }).map((_, i) => (
        <div key={`b${i}`} className="w-10 h-10 bg-orange-400 rounded-lg flex items-center justify-center text-xl animate-pop shadow-md" style={{ animationDelay: `${(num1 + i) * 0.05}s` }}>
          🍊
        </div>
      ))}
    </div>
    <span className="text-4xl font-bold text-green-600">=</span>
    <span className="text-4xl font-bold text-purple-600">?</span>
  </div>
)

// Subtraction Visual Exercise
const SubtractionExercise = ({ total, subtract }: { total: number; subtract: number }) => (
  <div className="flex flex-wrap justify-center items-center gap-2 p-4">
    <div className="flex flex-wrap justify-center gap-1 max-w-48">
      {Array.from({ length: total }).map((_, i) => (
        <div 
          key={i} 
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-md transition-all duration-300 ${
            i < subtract ? 'bg-gray-300 opacity-50 line-through' : 'bg-amber-400 animate-pop'
          }`}
          style={{ animationDelay: `${i * 0.05}s` }}
        >
          🦁
        </div>
      ))}
    </div>
    <div className="text-2xl font-bold text-red-600 ml-2">
      - {subtract} = ?
    </div>
  </div>
)

// Shape Exercise
const ShapeExercise = ({ correctShape }: { correctShape: string }) => {
  const shapes = ['🔴', '🟦', '🔺', '⭐', '💜', '🟢']
  const shapeNames: Record<string, string> = {
    '🔴': 'Circle',
    '🟦': 'Square',
    '🔺': 'Triangle',
    '⭐': 'Star',
    '💜': 'Diamond',
    '🟢': 'Oval'
  }
  
  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <p className="text-xl font-semibold text-gray-700">Find the {shapeNames[correctShape]}!</p>
      <div className="text-6xl animate-bounce">{correctShape}</div>
    </div>
  )
}

// Multiplication Visual Exercise
const MultiplicationExercise = ({ groups, itemsPerGroup }: { groups: number; itemsPerGroup: number }) => (
  <div className="flex flex-col items-center gap-4 p-4">
    <div className="flex gap-4 flex-wrap justify-center">
      {Array.from({ length: groups }).map((_, groupIdx) => (
        <div key={groupIdx} className="bg-purple-100 p-3 rounded-xl shadow-md">
          <div className="flex gap-1 flex-wrap justify-center">
            {Array.from({ length: itemsPerGroup }).map((_, itemIdx) => (
              <div 
                key={itemIdx} 
                className="w-8 h-8 bg-purple-400 rounded flex items-center justify-center text-lg animate-pop"
                style={{ animationDelay: `${(groupIdx * itemsPerGroup + itemIdx) * 0.05}s` }}
              >
                ⭐
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-purple-700 mt-1">Group {groupIdx + 1}</p>
        </div>
      ))}
    </div>
    <p className="text-xl font-semibold text-purple-700">
      {groups} groups × {itemsPerGroup} stars = ?
    </p>
  </div>
)

// Fraction Visual Exercise
const FractionExercise = ({ numerator, denominator }: { numerator: number; denominator: number }) => (
  <div className="flex flex-col items-center gap-4 p-4">
    <div className="flex flex-col items-center">
      <div className="w-48 h-48 relative">
        {/* Pizza base */}
        <div className="w-full h-full rounded-full bg-yellow-200 border-4 border-yellow-400 relative overflow-hidden">
          {Array.from({ length: denominator }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-1/2 h-1/2 origin-bottom-right ${
                i < numerator ? 'bg-red-400' : 'bg-transparent'
              }`}
              style={{
                transform: `rotate(${i * (360 / denominator)}deg)`,
                clipPath: 'polygon(100% 100%, 0 100%, 100% 0)',
              }}
            />
          ))}
          {/* Center circle */}
          <div className="absolute inset-1/3 bg-yellow-200 rounded-full border-2 border-yellow-400" />
        </div>
      </div>
      <p className="text-2xl font-bold text-orange-600 mt-4">
        {numerator}/{denominator} = ?
      </p>
    </div>
    <p className="text-lg text-gray-600">
      {numerator} slice{numerator > 1 ? 's' : ''} out of {denominator}
    </p>
  </div>
)

// Main Component
export default function MathCourse() {
  const [currentView, setCurrentView] = useState<'home' | 'lesson' | 'exercise'>('home')
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [currentExercise, setCurrentExercise] = useState(0)
  const [score, setScore] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [completedLessons, setCompletedLessons] = useState<number[]>([])
  const [totalStars, setTotalStars] = useState(0)

  // Lessons Data
  const [lessons, setLessons] = useState<Lesson[]>([
    {
      id: 1,
      title: 'Number Kingdom',
      description: 'Learn to count and recognize numbers from 1 to 20!',
      ageRange: '6-8 years',
      image: '/images/lessons/numbers.png',
      color: 'bg-gradient-to-br from-pink-400 to-purple-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'count', question: 'How many apples do you see?', visualItems: 5, correctAnswer: 5, hint: 'Count each apple one by one!' },
        { id: 2, type: 'count', question: 'Count the objects:', visualItems: 8, correctAnswer: 8, hint: 'Take your time counting!' },
        { id: 3, type: 'count', question: 'How many items are there?', visualItems: 12, correctAnswer: 12, hint: 'You can group them to count easier!' },
        { id: 4, type: 'count', question: 'Count carefully:', visualItems: 15, correctAnswer: 15, hint: 'Count row by row!' },
        { id: 5, type: 'count', question: 'How many do you see?', visualItems: 7, correctAnswer: 7, hint: 'Point to each one as you count!' },
      ]
    },
    {
      id: 2,
      title: 'Addition Adventure',
      description: 'Join the fun and learn how to add numbers together!',
      ageRange: '6-9 years',
      image: '/images/lessons/addition.png',
      color: 'bg-gradient-to-br from-green-400 to-teal-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'add', question: 'Add the fruits together!', visualItems: 3, visualItems2: 2, correctAnswer: 5, hint: '3 + 2 = ?' },
        { id: 2, type: 'add', question: 'What is the sum?', visualItems: 4, visualItems2: 3, correctAnswer: 7, hint: '4 + 3 = ?' },
        { id: 3, type: 'add', question: 'Add these numbers!', visualItems: 5, visualItems2: 4, correctAnswer: 9, hint: '5 + 4 = ?' },
        { id: 4, type: 'add', question: 'What do you get when you add?', visualItems: 6, visualItems2: 5, correctAnswer: 11, hint: '6 + 5 = ?' },
        { id: 5, type: 'add', question: 'Find the total!', visualItems: 7, visualItems2: 6, correctAnswer: 13, hint: '7 + 6 = ?' },
      ]
    },
    {
      id: 3,
      title: 'Subtraction Safari',
      description: 'Go on a safari adventure and learn subtraction with animals!',
      ageRange: '7-10 years',
      image: '/images/lessons/subtraction.png',
      color: 'bg-gradient-to-br from-amber-400 to-orange-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'subtract', question: 'Some lions are leaving!', visualItems: 5, visualItems2: 2, correctAnswer: 3, hint: '5 - 2 = ?' },
        { id: 2, type: 'subtract', question: 'How many animals stay?', visualItems: 8, visualItems2: 3, correctAnswer: 5, hint: '8 - 3 = ?' },
        { id: 3, type: 'subtract', question: 'Subtract the animals:', visualItems: 10, visualItems2: 4, correctAnswer: 6, hint: '10 - 4 = ?' },
        { id: 4, type: 'subtract', question: 'What is left?', visualItems: 12, visualItems2: 5, correctAnswer: 7, hint: '12 - 5 = ?' },
        { id: 5, type: 'subtract', question: 'Find the difference!', visualItems: 15, visualItems2: 7, correctAnswer: 8, hint: '15 - 7 = ?' },
      ]
    },
    {
      id: 4,
      title: 'Shape World',
      description: 'Discover amazing shapes and patterns all around us!',
      ageRange: '6-10 years',
      image: '/images/lessons/shapes.png',
      color: 'bg-gradient-to-br from-blue-400 to-indigo-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'shape', question: 'What shape is this?', correctAnswer: 'Circle', hint: 'It\'s round like a ball!' },
        { id: 2, type: 'shape', question: 'Name this shape:', correctAnswer: 'Triangle', hint: 'It has 3 corners!' },
        { id: 3, type: 'shape', question: 'What shape do you see?', correctAnswer: 'Square', hint: 'It has 4 equal sides!' },
        { id: 4, type: 'shape', question: 'Identify this shape:', correctAnswer: 'Star', hint: 'It shines in the night sky!' },
        { id: 5, type: 'shape', question: 'What is this shape?', correctAnswer: 'Diamond', hint: 'It\'s like a tilted square!' },
      ]
    },
    {
      id: 5,
      title: 'Multiplication Magic',
      description: 'Unlock the magic of multiplication with groups and arrays!',
      ageRange: '8-11 years',
      image: '/images/lessons/multiplication.png',
      color: 'bg-gradient-to-br from-purple-400 to-pink-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'multiply', question: 'Count the stars in groups!', visualItems: 2, visualItems2: 3, correctAnswer: 6, hint: '2 × 3 = ?' },
        { id: 2, type: 'multiply', question: 'How many stars total?', visualItems: 3, visualItems2: 4, correctAnswer: 12, hint: '3 × 4 = ?' },
        { id: 3, type: 'multiply', question: 'Multiply the groups!', visualItems: 4, visualItems2: 3, correctAnswer: 12, hint: '4 × 3 = ?' },
        { id: 4, type: 'multiply', question: 'Find the product!', visualItems: 5, visualItems2: 4, correctAnswer: 20, hint: '5 × 4 = ?' },
        { id: 5, type: 'multiply', question: 'What is the answer?', visualItems: 6, visualItems2: 3, correctAnswer: 18, hint: '6 × 3 = ?' },
      ]
    },
    {
      id: 6,
      title: 'Fraction Fun',
      description: 'Learn about fractions with delicious pizza and pie slices!',
      ageRange: '9-12 years',
      image: '/images/lessons/fractions.png',
      color: 'bg-gradient-to-br from-red-400 to-rose-500',
      completed: false,
      stars: 0,
      exercises: [
        { id: 1, type: 'fraction', question: 'What fraction is shaded?', visualItems: 1, visualItems2: 2, correctAnswer: 0.5, hint: 'Half of the pizza!' },
        { id: 2, type: 'fraction', question: 'Name this fraction:', visualItems: 1, visualItems2: 4, correctAnswer: 0.25, hint: 'One quarter!' },
        { id: 3, type: 'fraction', question: 'What fraction do you see?', visualItems: 2, visualItems2: 4, correctAnswer: 0.5, hint: 'Two quarters = ?' },
        { id: 4, type: 'fraction', question: 'Convert to decimal:', visualItems: 3, visualItems2: 4, correctAnswer: 0.75, hint: 'Three quarters!' },
        { id: 5, type: 'fraction', question: 'What is this as a decimal?', visualItems: 1, visualItems2: 3, correctAnswer: 0.33, hint: 'One third ≈ ?' },
      ]
    },
  ])

  // Handle answer submission
  const handleAnswer = useCallback((answer: number | string) => {
    if (!selectedLesson) return
    
    const exercise = selectedLesson.exercises[currentExercise]
    const isCorrect = answer === exercise.correctAnswer
    
    setFeedback(isCorrect ? 'correct' : 'incorrect')
    
    if (isCorrect) {
      setScore(prev => prev + 1)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 2000)
    }
    
    setTimeout(() => {
      setFeedback(null)
      if (currentExercise < selectedLesson.exercises.length - 1) {
        setCurrentExercise(prev => prev + 1)
      } else {
        // Lesson completed
        const stars = score >= 4 ? 3 : score >= 3 ? 2 : score >= 2 ? 1 : 0
        const updatedLessons = lessons.map(l => 
          l.id === selectedLesson.id ? { ...l, completed: true, stars } : l
        )
        setLessons(updatedLessons)
        setCompletedLessons(prev => [...prev, selectedLesson.id])
        setTotalStars(prev => prev + stars)
        setCurrentView('lesson')
        setCurrentExercise(0)
        setScore(0)
      }
    }, 1500)
  }, [selectedLesson, currentExercise, score, lessons])

  // Get options for exercise
  const getExerciseOptions = (exercise: Exercise): (number | string)[] => {
    if (exercise.type === 'shape') {
      return ['Circle', 'Triangle', 'Square', 'Star', 'Diamond', 'Oval']
    }
    const correct = exercise.correctAnswer as number
    const options = [correct]
    while (options.length < 4) {
      const offset = Math.floor(Math.random() * 5) + 1
      const newOption = correct + (Math.random() > 0.5 ? offset : -offset)
      if (newOption > 0 && !options.includes(newOption)) {
        options.push(newOption)
      }
    }
    return options.sort(() => Math.random() - 0.5)
  }

  // Render home view
  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/lessons/mascot.png" alt="Math Wizard" className="w-12 h-12 rounded-full shadow-md" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Math Adventure
              </h1>
              <p className="text-sm text-gray-500">Fun Learning for Kids!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-yellow-100 px-4 py-2 rounded-full flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="font-bold text-yellow-700">{totalStars}</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-full flex items-center gap-2">
              <span className="text-xl">📚</span>
              <span className="font-bold text-green-700">{completedLessons.length}/6</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Welcome to Math Adventure! 🎉
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Learn math through fun games and interactive lessons!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-blue-100 px-6 py-3 rounded-full">
              <span className="text-blue-700 font-semibold"> Ages 6-12</span>
            </div>
            <div className="bg-green-100 px-6 py-3 rounded-full">
              <span className="text-green-700 font-semibold"> 6 Lessons</span>
            </div>
            <div className="bg-purple-100 px-6 py-3 rounded-full">
              <span className="text-purple-700 font-semibold"> Interactive Exercises</span>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Choose Your Adventure!</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => {
                setSelectedLesson(lesson)
                setCurrentView('lesson')
                setCurrentExercise(0)
                setScore(0)
              }}
              className={`${lesson.color} rounded-2xl p-6 shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl relative overflow-hidden`}
            >
              {lesson.completed && (
                <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  ✓ Done!
                </div>
              )}
              <div className="relative z-10">
                <img
                  src={lesson.image}
                  alt={lesson.title}
                  className="w-full h-40 object-contain mb-4 drop-shadow-lg"
                />
                <h4 className="text-xl font-bold text-white mb-2">{lesson.title}</h4>
                <p className="text-white/90 text-sm mb-3">{lesson.description}</p>
                <div className="flex items-center justify-between">
                  <span className="bg-white/30 px-3 py-1 rounded-full text-white text-sm">
                    {lesson.ageRange}
                  </span>
                  <StarRating stars={lesson.stars} />
                </div>
              </div>
              {/* Decorative circles */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-white/10 rounded-full" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )

  // Render lesson view
  const renderLesson = () => {
    if (!selectedLesson) return null
    
    const progress = (currentExercise / selectedLesson.exercises.length) * 100
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span className="text-2xl">←</span>
              <span className="font-semibold">Back</span>
            </button>
            <h1 className="text-xl font-bold text-gray-800">{selectedLesson.title}</h1>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span className="font-bold text-purple-600">{score}/{selectedLesson.exercises.length}</span>
            </div>
          </div>
          <div className="px-4 pb-4">
            <ProgressBar progress={progress} color="bg-gradient-to-r from-purple-500 to-pink-500" />
          </div>
        </header>

        {/* Lesson Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
            <img
              src={selectedLesson.image}
              alt={selectedLesson.title}
              className="w-48 h-48 object-contain mx-auto mb-6 drop-shadow-lg"
            />
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedLesson.title}</h2>
              <p className="text-gray-600">{selectedLesson.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full">
                <span className="text-purple-700">Age: {selectedLesson.ageRange}</span>
              </div>
            </div>

            {selectedLesson.completed ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-green-600 mb-4">Lesson Completed!</h3>
                <StarRating stars={selectedLesson.stars} />
                <div className="mt-6">
                  <button
                    onClick={() => {
                      const resetLesson = { ...selectedLesson, completed: false, stars: 0 }
                      setSelectedLesson(resetLesson)
                      setCurrentExercise(0)
                      setScore(0)
                      setCurrentView('exercise')
                    }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  >
                    Try Again! 🔄
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Ready to start learning?
                </h3>
                <p className="text-gray-600 mb-6">
                  You will complete {selectedLesson.exercises.length} fun exercises!
                </p>
                <button
                  onClick={() => setCurrentView('exercise')}
                  className="bg-gradient-to-r from-green-400 to-teal-500 text-white px-10 py-4 rounded-full font-bold text-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-pulse"
                >
                  Start Learning! 🚀
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Render exercise view
  const renderExercise = () => {
    if (!selectedLesson) return null
    
    const exercise = selectedLesson.exercises[currentExercise]
    const options = getExerciseOptions(exercise)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
        <Confetti show={showConfetti} />
        
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentView('lesson')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span className="text-2xl">←</span>
              <span className="font-semibold">Back</span>
            </button>
            <div className="flex items-center gap-4">
              <span className="bg-purple-100 px-4 py-2 rounded-full text-purple-700 font-semibold">
                Question {currentExercise + 1}/{selectedLesson.exercises.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="font-bold text-yellow-600">{score}</span>
            </div>
          </div>
          <div className="px-4 pb-4">
            <ProgressBar 
              progress={((currentExercise + 1) / selectedLesson.exercises.length) * 100} 
              color="bg-gradient-to-r from-green-400 to-teal-500" 
            />
          </div>
        </header>

        {/* Exercise Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl transition-all duration-300 ${
            feedback === 'correct' ? 'ring-4 ring-green-400' : feedback === 'incorrect' ? 'ring-4 ring-red-400' : ''
          }`}>
            {/* Feedback Message */}
            {feedback && (
              <div className={`text-center mb-6 p-4 rounded-xl ${
                feedback === 'correct' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <span className="text-4xl">{feedback === 'correct' ? '🎉' : '😊'}</span>
                <p className={`text-xl font-bold ${feedback === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
                  {feedback === 'correct' ? 'Great Job!' : `Good try! The answer is ${exercise.correctAnswer}`}
                </p>
              </div>
            )}

            {/* Question */}
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              {exercise.question}
            </h2>

            {/* Visual Exercise */}
            <div className="mb-8">
              {exercise.type === 'count' && <CountingExercise count={exercise.visualItems || 0} />}
              {exercise.type === 'add' && (
                <AdditionExercise num1={exercise.visualItems || 0} num2={exercise.visualItems2 || 0} />
              )}
              {exercise.type === 'subtract' && (
                <SubtractionExercise total={exercise.visualItems || 0} subtract={exercise.visualItems2 || 0} />
              )}
              {exercise.type === 'shape' && <ShapeExercise correctShape={exercise.correctAnswer as string} />}
              {exercise.type === 'multiply' && (
                <MultiplicationExercise groups={exercise.visualItems || 0} itemsPerGroup={exercise.visualItems2 || 0} />
              )}
              {exercise.type === 'fraction' && (
                <FractionExercise numerator={exercise.visualItems || 0} denominator={exercise.visualItems2 || 0} />
              )}
            </div>

            {/* Hint */}
            {exercise.hint && (
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full text-yellow-700">
                  <span>💡</span>
                  <span className="text-sm">{exercise.hint}</span>
                </div>
              </div>
            )}

            {/* Answer Options */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  disabled={feedback !== null}
                  className={`p-6 rounded-2xl font-bold text-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
                    feedback === null
                      ? 'bg-gradient-to-br from-purple-400 to-pink-400 text-white hover:shadow-xl'
                      : option === exercise.correctAnswer
                        ? 'bg-green-400 text-white ring-4 ring-green-600'
                        : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <main>
      <style jsx global>{`
        @keyframes pop {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop {
          animation: pop 0.3s ease-out forwards;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 2s ease-in-out infinite;
        }
      `}</style>
      {currentView === 'home' && renderHome()}
      {currentView === 'lesson' && renderLesson()}
      {currentView === 'exercise' && renderExercise()}
    </main>
  )
}
