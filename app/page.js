'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, Brain, Award, TrendingUp, Check, X, RotateCcw, Pencil } from 'lucide-react'

export default function JapaneseLearningApp() {
  const [activeSection, setActiveSection] = useState('home')
  const [progress, setProgress] = useState({})
  const [achievements, setAchievements] = useState([])
  const [quizMode, setQuizMode] = useState(false)
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 })
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const canvasRef = useRef(null)
  const [drawingContext, setDrawingContext] = useState(null)

  // Hiragana data
  const hiraganaData = [
    { char: 'あ', romaji: 'a', group: 'vowels' },
    { char: 'い', romaji: 'i', group: 'vowels' },
    { char: 'う', romaji: 'u', group: 'vowels' },
    { char: 'え', romaji: 'e', group: 'vowels' },
    { char: 'お', romaji: 'o', group: 'vowels' },
    { char: 'か', romaji: 'ka', group: 'k-group' },
    { char: 'き', romaji: 'ki', group: 'k-group' },
    { char: 'く', romaji: 'ku', group: 'k-group' },
    { char: 'け', romaji: 'ke', group: 'k-group' },
    { char: 'こ', romaji: 'ko', group: 'k-group' },
    { char: 'さ', romaji: 'sa', group: 's-group' },
    { char: 'し', romaji: 'shi', group: 's-group' },
    { char: 'す', romaji: 'su', group: 's-group' },
    { char: 'せ', romaji: 'se', group: 's-group' },
    { char: 'そ', romaji: 'so', group: 's-group' },
    { char: 'た', romaji: 'ta', group: 't-group' },
    { char: 'ち', romaji: 'chi', group: 't-group' },
    { char: 'つ', romaji: 'tsu', group: 't-group' },
    { char: 'て', romaji: 'te', group: 't-group' },
    { char: 'と', romaji: 'to', group: 't-group' },
    { char: 'な', romaji: 'na', group: 'n-group' },
    { char: 'に', romaji: 'ni', group: 'n-group' },
    { char: 'ぬ', romaji: 'nu', group: 'n-group' },
    { char: 'ね', romaji: 'ne', group: 'n-group' },
    { char: 'の', romaji: 'no', group: 'n-group' },
    { char: 'は', romaji: 'ha', group: 'h-group' },
    { char: 'ひ', romaji: 'hi', group: 'h-group' },
    { char: 'ふ', romaji: 'fu', group: 'h-group' },
    { char: 'へ', romaji: 'he', group: 'h-group' },
    { char: 'ほ', romaji: 'ho', group: 'h-group' },
    { char: 'ま', romaji: 'ma', group: 'm-group' },
    { char: 'み', romaji: 'mi', group: 'm-group' },
    { char: 'む', romaji: 'mu', group: 'm-group' },
    { char: 'め', romaji: 'me', group: 'm-group' },
    { char: 'も', romaji: 'mo', group: 'm-group' },
    { char: 'や', romaji: 'ya', group: 'y-group' },
    { char: 'ゆ', romaji: 'yu', group: 'y-group' },
    { char: 'よ', romaji: 'yo', group: 'y-group' },
    { char: 'ら', romaji: 'ra', group: 'r-group' },
    { char: 'り', romaji: 'ri', group: 'r-group' },
    { char: 'る', romaji: 'ru', group: 'r-group' },
    { char: 'れ', romaji: 're', group: 'r-group' },
    { char: 'ろ', romaji: 'ro', group: 'r-group' },
    { char: 'わ', romaji: 'wa', group: 'w-group' },
    { char: 'を', romaji: 'wo', group: 'w-group' },
    { char: 'ん', romaji: 'n', group: 'n-group' }
  ]

  // Katakana data
  const katakanaData = [
    { char: 'ア', romaji: 'a', group: 'vowels' },
    { char: 'イ', romaji: 'i', group: 'vowels' },
    { char: 'ウ', romaji: 'u', group: 'vowels' },
    { char: 'エ', romaji: 'e', group: 'vowels' },
    { char: 'オ', romaji: 'o', group: 'vowels' },
    { char: 'カ', romaji: 'ka', group: 'k-group' },
    { char: 'キ', romaji: 'ki', group: 'k-group' },
    { char: 'ク', romaji: 'ku', group: 'k-group' },
    { char: 'ケ', romaji: 'ke', group: 'k-group' },
    { char: 'コ', romaji: 'ko', group: 'k-group' },
    { char: 'サ', romaji: 'sa', group: 's-group' },
    { char: 'シ', romaji: 'shi', group: 's-group' },
    { char: 'ス', romaji: 'su', group: 's-group' },
    { char: 'セ', romaji: 'se', group: 's-group' },
    { char: 'ソ', romaji: 'so', group: 's-group' },
    { char: 'タ', romaji: 'ta', group: 't-group' },
    { char: 'チ', romaji: 'chi', group: 't-group' },
    { char: 'ツ', romaji: 'tsu', group: 't-group' },
    { char: 'テ', romaji: 'te', group: 't-group' },
    { char: 'ト', romaji: 'to', group: 't-group' },
    { char: 'ナ', romaji: 'na', group: 'n-group' },
    { char: 'ニ', romaji: 'ni', group: 'n-group' },
    { char: 'ヌ', romaji: 'nu', group: 'n-group' },
    { char: 'ネ', romaji: 'ne', group: 'n-group' },
    { char: 'ノ', romaji: 'no', group: 'n-group' },
    { char: 'ハ', romaji: 'ha', group: 'h-group' },
    { char: 'ヒ', romaji: 'hi', group: 'h-group' },
    { char: 'フ', romaji: 'fu', group: 'h-group' },
    { char: 'ヘ', romaji: 'he', group: 'h-group' },
    { char: 'ホ', romaji: 'ho', group: 'h-group' },
    { char: 'マ', romaji: 'ma', group: 'm-group' },
    { char: 'ミ', romaji: 'mi', group: 'm-group' },
    { char: 'ム', romaji: 'mu', group: 'm-group' },
    { char: 'メ', romaji: 'me', group: 'm-group' },
    { char: 'モ', romaji: 'mo', group: 'm-group' },
    { char: 'ヤ', romaji: 'ya', group: 'y-group' },
    { char: 'ユ', romaji: 'yu', group: 'y-group' },
    { char: 'ヨ', romaji: 'yo', group: 'y-group' },
    { char: 'ラ', romaji: 'ra', group: 'r-group' },
    { char: 'リ', romaji: 'ri', group: 'r-group' },
    { char: 'ル', romaji: 'ru', group: 'r-group' },
    { char: 'レ', romaji: 're', group: 'r-group' },
    { char: 'ロ', romaji: 'ro', group: 'r-group' },
    { char: 'ワ', romaji: 'wa', group: 'w-group' },
    { char: 'ヲ', romaji: 'wo', group: 'w-group' },
    { char: 'ン', romaji: 'n', group: 'n-group' }
  ]

  // Kanji data
  const kanjiData = [
    { char: '日', meaning: 'Sun, Day', readings: { onyomi: 'ニチ、ジツ', kunyomi: 'ひ、か' }, example: '日本 (にほん) - Japan' },
    { char: '月', meaning: 'Moon, Month', readings: { onyomi: 'ゲツ、ガツ', kunyomi: 'つき' }, example: '一月 (いちがつ) - January' },
    { char: '火', meaning: 'Fire', readings: { onyomi: 'カ', kunyomi: 'ひ' }, example: '火曜日 (かようび) - Tuesday' },
    { char: '水', meaning: 'Water', readings: { onyomi: 'スイ', kunyomi: 'みず' }, example: '水曜日 (すいようび) - Wednesday' },
    { char: '木', meaning: 'Tree, Wood', readings: { onyomi: 'ボク、モク', kunyomi: 'き' }, example: '木曜日 (もくようび) - Thursday' },
    { char: '金', meaning: 'Gold, Money', readings: { onyomi: 'キン、コン', kunyomi: 'かね' }, example: '金曜日 (きんようび) - Friday' },
    { char: '土', meaning: 'Earth, Soil', readings: { onyomi: 'ド、ト', kunyomi: 'つち' }, example: '土曜日 (どようび) - Saturday' },
    { char: '人', meaning: 'Person', readings: { onyomi: 'ジン、ニン', kunyomi: 'ひと' }, example: '日本人 (にほんじん) - Japanese person' },
    { char: '本', meaning: 'Book, Origin', readings: { onyomi: 'ホン', kunyomi: 'もと' }, example: '本 (ほん) - Book' },
    { char: '大', meaning: 'Big, Large', readings: { onyomi: 'ダイ、タイ', kunyomi: 'おお' }, example: '大きい (おおきい) - Big' },
    { char: '小', meaning: 'Small, Little', readings: { onyomi: 'ショウ', kunyomi: 'ちい、こ、お' }, example: '小さい (ちいさい) - Small' },
    { char: '山', meaning: 'Mountain', readings: { onyomi: 'サン、セン', kunyomi: 'やま' }, example: '山 (やま) - Mountain' },
    { char: '川', meaning: 'River', readings: { onyomi: 'セン', kunyomi: 'かわ' }, example: '川 (かわ) - River' },
    { char: '中', meaning: 'Middle, Inside', readings: { onyomi: 'チュウ', kunyomi: 'なか' }, example: '中 (なか) - Inside' },
    { char: '上', meaning: 'Above, Up', readings: { onyomi: 'ジョウ', kunyomi: 'うえ、あ' }, example: '上 (うえ) - Above' },
    { char: '下', meaning: 'Below, Down', readings: { onyomi: 'カ、ゲ', kunyomi: 'した、さ、くだ、お' }, example: '下 (した) - Below' }
  ]

  // Grammar patterns
  const grammarData = [
    {
      pattern: 'です (desu)',
      meaning: 'To be (polite)',
      explanation: 'Used to state facts or describe things politely',
      examples: [
        { japanese: '私は学生です。', romaji: 'Watashi wa gakusei desu.', english: 'I am a student.' },
        { japanese: 'これは本です。', romaji: 'Kore wa hon desu.', english: 'This is a book.' }
      ]
    },
    {
      pattern: 'は (wa) - Topic Marker',
      meaning: 'As for..., Speaking of...',
      explanation: 'Marks the topic of the sentence',
      examples: [
        { japanese: '私は田中です。', romaji: 'Watashi wa Tanaka desu.', english: 'I am Tanaka.' },
        { japanese: '日本は美しいです。', romaji: 'Nihon wa utsukushii desu.', english: 'Japan is beautiful.' }
      ]
    },
    {
      pattern: 'を (wo/o) - Object Marker',
      meaning: 'Marks the direct object',
      explanation: 'Indicates what the action is being done to',
      examples: [
        { japanese: 'パンを食べます。', romaji: 'Pan wo tabemasu.', english: 'I eat bread.' },
        { japanese: '水を飲みます。', romaji: 'Mizu wo nomimasu.', english: 'I drink water.' }
      ]
    },
    {
      pattern: 'に (ni) - Location/Time Marker',
      meaning: 'At, to, in, on',
      explanation: 'Marks location, destination, or time',
      examples: [
        { japanese: '学校に行きます。', romaji: 'Gakkou ni ikimasu.', english: 'I go to school.' },
        { japanese: '東京に住んでいます。', romaji: 'Tokyo ni sundeimasu.', english: 'I live in Tokyo.' }
      ]
    },
    {
      pattern: 'ます (masu) - Polite Verb Ending',
      meaning: 'Polite present/future tense',
      explanation: 'Makes verbs polite and indicates present or future action',
      examples: [
        { japanese: '食べます。', romaji: 'Tabemasu.', english: 'I eat/will eat.' },
        { japanese: '行きます。', romaji: 'Ikimasu.', english: 'I go/will go.' }
      ]
    },
    {
      pattern: 'ません (masen) - Negative Polite',
      meaning: 'Do not, will not (polite)',
      explanation: 'Polite negative form of verbs',
      examples: [
        { japanese: '食べません。', romaji: 'Tabemasen.', english: 'I do not eat.' },
        { japanese: '行きません。', romaji: 'Ikimasen.', english: 'I do not go.' }
      ]
    }
  ]

  // Vocabulary data
  const vocabularyData = {
    greetings: [
      { japanese: 'おはようございます', romaji: 'Ohayou gozaimasu', english: 'Good morning' },
      { japanese: 'こんにちは', romaji: 'Konnichiwa', english: 'Hello/Good afternoon' },
      { japanese: 'こんばんは', romaji: 'Konbanwa', english: 'Good evening' },
      { japanese: 'さようなら', romaji: 'Sayounara', english: 'Goodbye' },
      { japanese: 'ありがとうございます', romaji: 'Arigatou gozaimasu', english: 'Thank you' },
      { japanese: 'すみません', romaji: 'Sumimasen', english: 'Excuse me/Sorry' }
    ],
    numbers: [
      { japanese: '一', romaji: 'ichi', english: '1' },
      { japanese: '二', romaji: 'ni', english: '2' },
      { japanese: '三', romaji: 'san', english: '3' },
      { japanese: '四', romaji: 'shi/yon', english: '4' },
      { japanese: '五', romaji: 'go', english: '5' },
      { japanese: '六', romaji: 'roku', english: '6' },
      { japanese: '七', romaji: 'shichi/nana', english: '7' },
      { japanese: '八', romaji: 'hachi', english: '8' },
      { japanese: '九', romaji: 'kyuu/ku', english: '9' },
      { japanese: '十', romaji: 'juu', english: '10' }
    ],
    colors: [
      { japanese: '赤', romaji: 'aka', english: 'red' },
      { japanese: '青', romaji: 'ao', english: 'blue' },
      { japanese: '黄色', romaji: 'kiiro', english: 'yellow' },
      { japanese: '緑', romaji: 'midori', english: 'green' },
      { japanese: '白', romaji: 'shiro', english: 'white' },
      { japanese: '黒', romaji: 'kuro', english: 'black' }
    ],
    food: [
      { japanese: 'ご飯', romaji: 'gohan', english: 'rice/meal' },
      { japanese: 'パン', romaji: 'pan', english: 'bread' },
      { japanese: '水', romaji: 'mizu', english: 'water' },
      { japanese: 'お茶', romaji: 'ocha', english: 'tea' },
      { japanese: '寿司', romaji: 'sushi', english: 'sushi' },
      { japanese: 'ラーメン', romaji: 'raamen', english: 'ramen' }
    ]
  }

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('japaneseProgress')
    const savedAchievements = localStorage.getItem('japaneseAchievements')
    if (savedProgress) setProgress(JSON.parse(savedProgress))
    if (savedAchievements) setAchievements(JSON.parse(savedAchievements))
  }, [])

  // Save progress
  const updateProgress = (section, value) => {
    const newProgress = { ...progress, [section]: value }
    setProgress(newProgress)
    localStorage.setItem('japaneseProgress', JSON.stringify(newProgress))
    checkAchievements(newProgress)
  }

  // Check and award achievements
  const checkAchievements = (currentProgress) => {
    const newAchievements = [...achievements]
    
    if (currentProgress.hiragana >= 100 && !newAchievements.includes('hiragana_master')) {
      newAchievements.push('hiragana_master')
    }
    if (currentProgress.katakana >= 100 && !newAchievements.includes('katakana_master')) {
      newAchievements.push('katakana_master')
    }
    if (currentProgress.kanji >= 50 && !newAchievements.includes('kanji_beginner')) {
      newAchievements.push('kanji_beginner')
    }
    
    if (newAchievements.length > achievements.length) {
      setAchievements(newAchievements)
      localStorage.setItem('japaneseAchievements', JSON.stringify(newAchievements))
    }
  }

  // Quiz functions
  const startQuiz = (type) => {
    let quizData = []
    if (type === 'hiragana') {
      quizData = hiraganaData.slice(0, 10)
    } else if (type === 'katakana') {
      quizData = katakanaData.slice(0, 10)
    } else if (type === 'kanji') {
      quizData = kanjiData.slice(0, 5)
    }
    
    const randomQuiz = quizData[Math.floor(Math.random() * quizData.length)]
    setCurrentQuiz({ ...randomQuiz, type })
    setQuizMode(true)
    setQuizScore({ correct: 0, total: 0 })
    setSelectedAnswer(null)
    setShowResult(false)
  }

  const checkAnswer = (answer) => {
    setSelectedAnswer(answer)
    setShowResult(true)
    const isCorrect = answer === currentQuiz.romaji || answer === currentQuiz.meaning
    if (isCorrect) {
      setQuizScore({ ...quizScore, correct: quizScore.correct + 1, total: quizScore.total + 1 })
    } else {
      setQuizScore({ ...quizScore, total: quizScore.total + 1 })
    }
  }

  const nextQuiz = () => {
    let quizData = []
    if (currentQuiz.type === 'hiragana') {
      quizData = hiraganaData
    } else if (currentQuiz.type === 'katakana') {
      quizData = katakanaData
    } else if (currentQuiz.type === 'kanji') {
      quizData = kanjiData
    }
    
    const randomQuiz = quizData[Math.floor(Math.random() * quizData.length)]
    setCurrentQuiz({ ...randomQuiz, type: currentQuiz.type })
    setSelectedAnswer(null)
    setShowResult(false)
  }

  // Canvas drawing functions
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      ctx.strokeStyle = '#000'
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      setDrawingContext(ctx)
    }
  }, [activeSection])

  const startDrawing = (e) => {
    if (!drawingContext) return
    setIsDrawing(true)
    const rect = canvasRef.current.getBoundingClientRect()
    drawingContext.beginPath()
    drawingContext.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const draw = (e) => {
    if (!isDrawing || !drawingContext) return
    const rect = canvasRef.current.getBoundingClientRect()
    drawingContext.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    drawingContext.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    if (!drawingContext || !canvasRef.current) return
    drawingContext.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-red-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">jikri.learn</h1>
            </div>
            <div className="hidden md:flex space-x-1">
              <Button variant={activeSection === 'home' ? 'default' : 'ghost'} onClick={() => setActiveSection('home')}>Beranda</Button>
              <Button variant={activeSection === 'hiragana' ? 'default' : 'ghost'} onClick={() => setActiveSection('hiragana')}>Hiragana</Button>
              <Button variant={activeSection === 'katakana' ? 'default' : 'ghost'} onClick={() => setActiveSection('katakana')}>Katakana</Button>
              <Button variant={activeSection === 'kanji' ? 'default' : 'ghost'} onClick={() => setActiveSection('kanji')}>Kanji</Button>
              <Button variant={activeSection === 'grammar' ? 'default' : 'ghost'} onClick={() => setActiveSection('grammar')}>Tata Bahasa</Button>
              <Button variant={activeSection === 'vocabulary' ? 'default' : 'ghost'} onClick={() => setActiveSection('vocabulary')}>Kosakata</Button>
              <Button variant={activeSection === 'practice' ? 'default' : 'ghost'} onClick={() => setActiveSection('practice')}>Latihan</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Home Section */}
        {activeSection === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" 
                alt="Japanese Culture" 
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
                <div className="container mx-auto px-8">
                  <h2 className="text-5xl font-bold text-white mb-4">Belajar Bahasa Jepang</h2>
                  <p className="text-xl text-white/90 mb-6">Platform pembelajaran lengkap dan interaktif</p>
                  <Button size="lg" className="bg-red-600 hover:bg-red-700" onClick={() => setActiveSection('hiragana')}>
                    Mulai Belajar
                  </Button>
                </div>
              </div>
            </div>

            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Kemajuan Pembelajaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Hiragana</span>
                    <span className="text-sm text-muted-foreground">{progress.hiragana || 0}%</span>
                  </div>
                  <Progress value={progress.hiragana || 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Katakana</span>
                    <span className="text-sm text-muted-foreground">{progress.katakana || 0}%</span>
                  </div>
                  <Progress value={progress.katakana || 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Kanji</span>
                    <span className="text-sm text-muted-foreground">{progress.kanji || 0}%</span>
                  </div>
                  <Progress value={progress.kanji || 0} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('hiragana')}>
                <CardHeader>
                  <CardTitle>あ Hiragana</CardTitle>
                  <CardDescription>Belajar alfabet dasar Jepang</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.unsplash.com/photo-1584830286962-07c9d5256c80" alt="Hiragana" className="w-full h-40 object-cover rounded-lg mb-4" />
                  <p className="text-sm text-muted-foreground">46 karakter dasar sistem penulisan Jepang</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('katakana')}>
                <CardHeader>
                  <CardTitle>ア Katakana</CardTitle>
                  <CardDescription>Pelajari karakter untuk kata asing</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.unsplash.com/photo-1682787283049-d37de81646b4" alt="Katakana" className="w-full h-40 object-cover rounded-lg mb-4" />
                  <p className="text-sm text-muted-foreground">Sistem penulisan untuk kata pinjaman</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('kanji')}>
                <CardHeader>
                  <CardTitle>漢 Kanji</CardTitle>
                  <CardDescription>Kuasai karakter Tionghoa</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg" alt="Kanji" className="w-full h-40 object-cover rounded-lg mb-4" />
                  <p className="text-sm text-muted-foreground">Karakter kompleks dengan makna mendalam</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('grammar')}>
                <CardHeader>
                  <CardTitle>文 Tata Bahasa</CardTitle>
                  <CardDescription>Pahami struktur kalimat</CardDescription>
                </CardHeader>
                <CardContent>
                  <Brain className="w-16 h-16 text-blue-600 mb-4" />
                  <p className="text-sm text-muted-foreground">Pola dan aturan tata bahasa Jepang</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('vocabulary')}>
                <CardHeader>
                  <CardTitle>語 Kosakata</CardTitle>
                  <CardDescription>Perluas bank kata Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg" alt="Vocabulary" className="w-full h-40 object-cover rounded-lg mb-4" />
                  <p className="text-sm text-muted-foreground">Kata dan frasa esensial</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveSection('practice')}>
                <CardHeader>
                  <CardTitle>✎ Latihan</CardTitle>
                  <CardDescription>Uji pengetahuan Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <Pencil className="w-16 h-16 text-green-600 mb-4" />
                  <p className="text-sm text-muted-foreground">Kuis dan latihan menulis</p>
                </CardContent>
              </Card>
            </div>

            {/* Achievements */}
            {achievements.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-yellow-500" />
                    Pencapaian
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {achievements.includes('hiragana_master') && (
                      <Badge variant="secondary" className="text-lg py-2">🎌 Master Hiragana</Badge>
                    )}
                    {achievements.includes('katakana_master') && (
                      <Badge variant="secondary" className="text-lg py-2">🎯 Master Katakana</Badge>
                    )}
                    {achievements.includes('kanji_beginner') && (
                      <Badge variant="secondary" className="text-lg py-2">📚 Pemula Kanji</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Hiragana Section */}
        {activeSection === 'hiragana' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Hiragana あいうえお</h2>
              <Button onClick={() => startQuiz('hiragana')}>Mulai Kuis</Button>
            </div>
            
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-5 md:grid-cols-10 gap-4">
                  {hiraganaData.map((item, index) => (
                    <div 
                      key={index}
                      className="aspect-square border-2 border-gray-200 rounded-lg flex flex-col items-center justify-center hover:border-red-500 hover:shadow-lg transition-all cursor-pointer bg-white"
                      onClick={() => updateProgress('hiragana', Math.min(100, (progress.hiragana || 0) + 2))}
                    >
                      <span className="text-3xl font-bold">{item.char}</span>
                      <span className="text-sm text-muted-foreground mt-1">{item.romaji}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tips Belajar Hiragana</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Hiragana adalah alfabet fonetik dasar bahasa Jepang</li>
                  <li>Terdiri dari 46 karakter dasar yang mewakili suku kata</li>
                  <li>Latih setiap karakter sampai Anda bisa mengingatnya tanpa melihat</li>
                  <li>Gunakan mnemonik (jembatan keledai) untuk membantu mengingat</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Katakana Section */}
        {activeSection === 'katakana' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Katakana アイウエオ</h2>
              <Button onClick={() => startQuiz('katakana')}>Mulai Kuis</Button>
            </div>
            
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-5 md:grid-cols-10 gap-4">
                  {katakanaData.map((item, index) => (
                    <div 
                      key={index}
                      className="aspect-square border-2 border-gray-200 rounded-lg flex flex-col items-center justify-center hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer bg-white"
                      onClick={() => updateProgress('katakana', Math.min(100, (progress.katakana || 0) + 2))}
                    >
                      <span className="text-3xl font-bold">{item.char}</span>
                      <span className="text-sm text-muted-foreground mt-1">{item.romaji}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tips Belajar Katakana</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Katakana digunakan terutama untuk kata-kata asing dan nama</li>
                  <li>Memiliki bentuk yang lebih angular dibanding Hiragana</li>
                  <li>Penting untuk membaca menu, tanda, dan produk impor</li>
                  <li>Latih dengan membaca kata-kata asing dalam Katakana</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Kanji Section */}
        {activeSection === 'kanji' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Kanji 漢字</h2>
              <Button onClick={() => startQuiz('kanji')}>Mulai Kuis</Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {kanjiData.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow" onClick={() => updateProgress('kanji', Math.min(100, (progress.kanji || 0) + 6))}>
                  <CardHeader>
                    <CardTitle className="text-5xl text-center">{item.char}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <p className="font-semibold">Arti: <span className="font-normal">{item.meaning}</span></p>
                    </div>
                    <div>
                      <p className="font-semibold">Onyomi: <span className="font-normal">{item.readings.onyomi}</span></p>
                      <p className="font-semibold">Kunyomi: <span className="font-normal">{item.readings.kunyomi}</span></p>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-sm text-muted-foreground">Contoh:</p>
                      <p className="text-sm">{item.example}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Tentang Kanji</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Kanji adalah karakter yang diadopsi dari Tiongkok</li>
                  <li>Setiap kanji memiliki arti dan biasanya beberapa cara baca</li>
                  <li>Onyomi (音読み) adalah pembacaan gaya Tionghoa</li>
                  <li>Kunyomi (訓読み) adalah pembacaan asli Jepang</li>
                  <li>Ada sekitar 2000-3000 kanji yang umum digunakan</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Grammar Section */}
        {activeSection === 'grammar' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Tata Bahasa 文法</h2>
            
            <div className="space-y-4">
              {grammarData.map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{item.pattern}</CardTitle>
                    <CardDescription>{item.meaning}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{item.explanation}</p>
                    <div className="space-y-3">
                      <p className="font-semibold">Contoh:</p>
                      {item.examples.map((example, idx) => (
                        <div key={idx} className="bg-muted p-4 rounded-lg space-y-1">
                          <p className="text-lg">{example.japanese}</p>
                          <p className="text-sm text-muted-foreground">{example.romaji}</p>
                          <p className="text-sm font-medium">{example.english}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Vocabulary Section */}
        {activeSection === 'vocabulary' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Kosakata 語彙</h2>
            
            <Tabs defaultValue="greetings">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="greetings">Salam</TabsTrigger>
                <TabsTrigger value="numbers">Angka</TabsTrigger>
                <TabsTrigger value="colors">Warna</TabsTrigger>
                <TabsTrigger value="food">Makanan</TabsTrigger>
              </TabsList>

              <TabsContent value="greetings" className="space-y-2">
                {vocabularyData.greetings.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="flex justify-between items-center p-4">
                      <div>
                        <p className="text-xl font-bold">{item.japanese}</p>
                        <p className="text-sm text-muted-foreground">{item.romaji}</p>
                      </div>
                      <p className="text-lg">{item.english}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="numbers" className="space-y-2">
                {vocabularyData.numbers.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="flex justify-between items-center p-4">
                      <div>
                        <p className="text-xl font-bold">{item.japanese}</p>
                        <p className="text-sm text-muted-foreground">{item.romaji}</p>
                      </div>
                      <p className="text-lg">{item.english}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="colors" className="space-y-2">
                {vocabularyData.colors.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="flex justify-between items-center p-4">
                      <div>
                        <p className="text-xl font-bold">{item.japanese}</p>
                        <p className="text-sm text-muted-foreground">{item.romaji}</p>
                      </div>
                      <p className="text-lg">{item.english}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="food" className="space-y-2">
                {vocabularyData.food.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="flex justify-between items-center p-4">
                      <div>
                        <p className="text-xl font-bold">{item.japanese}</p>
                        <p className="text-sm text-muted-foreground">{item.romaji}</p>
                      </div>
                      <p className="text-lg">{item.english}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* Practice Section */}
        {activeSection === 'practice' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Latihan 練習</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Writing Practice */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Pencil className="w-5 h-5" />
                    Latihan Menulis
                  </CardTitle>
                  <CardDescription>Latih menulis karakter Jepang</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={400}
                    className="border-2 border-gray-300 rounded-lg w-full cursor-crosshair bg-white"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                  />
                  <Button onClick={clearCanvas} variant="outline" className="w-full">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Hapus
                  </Button>
                </CardContent>
              </Card>

              {/* Quiz Options */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Kuis Hiragana</CardTitle>
                    <CardDescription>Uji pengetahuan Hiragana Anda</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={() => startQuiz('hiragana')} className="w-full">Mulai Kuis</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Kuis Katakana</CardTitle>
                    <CardDescription>Uji pengetahuan Katakana Anda</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={() => startQuiz('katakana')} className="w-full">Mulai Kuis</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Kuis Kanji</CardTitle>
                    <CardDescription>Uji pengetahuan Kanji Anda</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={() => startQuiz('kanji')} className="w-full">Mulai Kuis</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Quiz Modal */}
      {quizMode && currentQuiz && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Kuis {currentQuiz.type}</CardTitle>
                <Badge>{quizScore.correct}/{quizScore.total}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-6xl font-bold mb-4">{currentQuiz.char}</p>
                <p className="text-lg text-muted-foreground">Apa pembacaan karakter ini?</p>
              </div>

              {!showResult ? (
                <div className="grid grid-cols-2 gap-3">
                  {currentQuiz.type === 'kanji' ? (
                    // Kanji quiz shows meanings
                    [
                      currentQuiz.meaning,
                      kanjiData[Math.floor(Math.random() * kanjiData.length)].meaning,
                      kanjiData[Math.floor(Math.random() * kanjiData.length)].meaning,
                      kanjiData[Math.floor(Math.random() * kanjiData.length)].meaning
                    ].sort(() => Math.random() - 0.5).map((option, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="h-20 text-lg"
                        onClick={() => checkAnswer(option)}
                      >
                        {option}
                      </Button>
                    ))
                  ) : (
                    // Hiragana/Katakana quiz shows romaji
                    [
                      currentQuiz.romaji,
                      hiraganaData[Math.floor(Math.random() * hiraganaData.length)].romaji,
                      hiraganaData[Math.floor(Math.random() * hiraganaData.length)].romaji,
                      hiraganaData[Math.floor(Math.random() * hiraganaData.length)].romaji
                    ].sort(() => Math.random() - 0.5).map((option, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="h-20 text-lg"
                        onClick={() => checkAnswer(option)}
                      >
                        {option}
                      </Button>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg ${selectedAnswer === (currentQuiz.romaji || currentQuiz.meaning) ? 'bg-green-100' : 'bg-red-100'}`}>
                    {selectedAnswer === (currentQuiz.romaji || currentQuiz.meaning) ? (
                      <div className="flex items-center gap-2 text-green-800">
                        <Check className="w-5 h-5" />
                        <span className="font-semibold">Benar!</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-red-800">
                          <X className="w-5 h-5" />
                          <span className="font-semibold">Salah!</span>
                        </div>
                        <p className="text-sm">Jawaban yang benar: {currentQuiz.romaji || currentQuiz.meaning}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={nextQuiz} className="flex-1">Soal Berikutnya</Button>
                    <Button onClick={() => setQuizMode(false)} variant="outline">Selesai</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>jikri.learn - Platform Pembelajaran Bahasa Jepang © 2025</p>
        </div>
      </footer>
    </div>
  )
}