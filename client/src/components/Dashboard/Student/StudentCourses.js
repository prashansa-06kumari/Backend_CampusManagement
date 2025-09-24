import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Calendar, 
  Star,
  Play,
  FileText,
  Download,
  Eye,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  MessageSquare,
  Award,
  Bookmark,
  Plus,
  X,
  Calendar as CalendarIcon,
  FileDown,
  FileVideo,
  FileImage,
  FileCode,
  FileArchive,
  FileSpreadsheet,
  FileAudio,
  File,
  FileCheck,
  FileX,
  FileClock,
  FileBarChart,
  FileQuestion,
  FilePieChart,
  FileDigit,
  FileTerminal,
  FileJson,
  FileText as FileTextIcon,
  FileSignature,
  FileType,
  FileWarning,
  FileSearch,
  FileInput,
  FileOutput,
  FileStack,
  FileAxis3d,
  FileBadge2,
  FileBox,
  FileCog,
  FileDiff,
  FileHeart,
  FileKey2,
  FileLock2,
  FileMinus2,
  FilePenLine,
  FilePlus2,
  FileScan,
  FileSliders,
  FileSymlink,
  FileUp,
  FileVolume2,
  FileX2,
  FileZip,
  FileDigit as FileNumbers,
  FileQuestion as FileQuestionIcon,
  FileSearch as FileSearchIcon,
  FileTerminal as FileCode2,
  FileType as FileType2,
  FileWarning as FileAlert,
  File as FileBlank,
  FileCheck as FileCheck2,
  FileClock as FileClock2,
  FileBarChart as FileBarChart2,
  FilePieChart as FilePieChart2,
  FileJson as FileJson2,
  FileText as FileText2,
  FileSignature as FileSignature2,
  FileInput as FileInput2,
  FileOutput as FileOutput2,
  FileStack as FileStack2,
  FileAxis3d as FileAxis3d2,
  FileBadge2 as FileBadge,
  FileBox as FileBox2,
  FileCog as FileCog2,
  FileDiff as FileDiff2,
  FileHeart as FileHeart2,
  FileKey2 as FileKey,
  FileLock2 as FileLock,
  FileMinus2 as FileMinus,
  FilePenLine as FileEdit,
  FilePlus2 as FilePlus,
  FileScan as FileScan2,
  FileSliders as FileSettings,
  FileSymlink as FileSymlink2,
  FileUp as FileUpload,
  FileVolume2 as FileVolume,
  FileX2 as FileXIcon,
  FileZip as FileArchive2,
  Book,
  BookOpenCheck,
  BookMarked,
  BookPlus,
  BookTemplate,
  BookUp2,
  BookUser,
  BookX,
  BookA,
  BookAudio,
  BookCheck,
  BookDashed,
  BookDown,
  BookHeadphones,
  BookHeart,
  BookImage,
  BookKey,
  BookLock,
  BookMarked as BookMarkedIcon,
  BookMinus,
  BookOpen as BookOpenIcon,
  BookOpenCheck as BookOpenCheckIcon,
  BookPlus as BookPlusIcon,
  BookTemplate as BookTemplateIcon,
  BookText,
  BookType,
  BookUp as BookUpIcon,
  BookUser as BookUserIcon,
  BookX as BookXIcon,
  BookmarkCheck,
  BookmarkMinus,
  BookmarkPlus,
  BookmarkX,
  Bookmark as BookmarkIcon,
  Bot,
  Brain,
  BrainCircuit,
  BrainCog,
  Briefcase,
  Brush,
  Bug,
  Building2,
  Bus,
  Cake,
  Calculator,
  CalendarCheck2,
  CalendarClock,
  CalendarDays,
  CalendarHeart,
  CalendarMinus,
  CalendarOff,
  CalendarPlus,
  CalendarRange,
  CalendarSearch,
  CalendarX2,
  Calendar as CalendarIcon2,
  Camera,
  Car,
  Carrot,
  Cast,
  CheckCircle2,
  CheckSquare,
  ChefHat,
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  Chrome,
  Circle,
  CircleDashed,
  CircleDot,
  CircleEllipsis,
  CircleEqual,
  CircleSlash,
  CircleSlashed,
  CircleUser,
  CircleUserRound,
  CircuitBoard,
  Clapperboard,
  ClipboardCheck,
  ClipboardCopy,
  ClipboardList,
  ClipboardPaste,
  ClipboardPen,
  ClipboardSignature,
  ClipboardType,
  ClipboardX,
  Clock1,
  Clock10,
  Clock11,
  Clock12,
  Clock2,
  Clock3,
  Clock4,
  Clock5,
  Clock6,
  Clock7,
  Clock8,
  Clock9,
  Cloud,
  CloudCog,
  CloudDownload,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudMoon,
  CloudOff,
  CloudRain,
  CloudSnow,
  CloudSun,
  CloudUpload,
  Cloudy,
  Code2,
  Code,
  Codepen,
  Codesandbox,
  Coffee,
  Cog,
  Command,
  Compass,
  Component,
  Computer,
  ConciergeBell,
  Construction,
  Contact,
  Cookie,
  Copy,
  Copyleft,
  Copyright,
  CreditCard,
  Croissant,
  Crop,
  Cross,
  Crosshair,
  Crown,
  CupSoda,
  CurlyBraces,
  Database,
  Delete,
  Diamond,
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Dices,
  Diff,
  Disc,
  Divide,
  DivideCircle,
  DivideSquare,
  Dna,
  DnaOff,
  DnD,
  Dog,
  DollarSign,
  Download as DownloadIcon,
  Dribbble,
  Droplet,
  Droplets,
  Drumstick,
  Dumbbell,
  Ear,
  EarOff,
  Edit,
  Edit2,
  Edit3,
  Egg,
  EggFried,
  Equal,
  EqualNot,
  Eraser,
  Euro,
  Expand,
  ExternalLink,
  Eye as EyeIcon,
  EyeOff,
  Facebook,
  Factory,
  Fan,
  FastForward,
  Feather,
  Figma,
  FileArchive as FileArchiveIcon,
  FileAudio as FileAudioIcon,
  FileAxis3d as FileAxis3dIcon,
  FileBadge2 as FileBadgeIcon,
  FileBarChart2 as FileBarChartIcon,
  FileBox as FileBoxIcon,
  FileCheck2 as FileCheckIcon,
  FileClock2 as FileClockIcon,
  FileCode2 as FileCodeIcon,
  FileCog2 as FileCogIcon,
  FileDiff2 as FileDiffIcon,
  FileDigit as FileDigitIcon,
  FileDown as FileDownIcon,
  FileEdit as FileEditIcon,
  FileHeart2 as FileHeartIcon,
  FileImage as FileImageIcon,
  FileInput2 as FileInputIcon,
  FileJson2 as FileJsonIcon,
  FileKey as FileKeyIcon,
  FileLineChart as FileLineChartIcon,
  FileLock as FileLockIcon,
  FileMinus as FileMinusIcon,
  FileOutput2 as FileOutputIcon,
  FilePieChart2 as FilePieChartIcon,
  FilePlus as FilePlusIcon,
  FileQuestionIcon as FileQuestionIcon2,
  FileScan2 as FileScanIcon,
  FileSearchIcon as FileSearchIcon2,
  FileSettings as FileSettingsIcon,
  FileSignature2 as FileSignatureIcon,
  FileSpreadsheet as FileSpreadsheetIcon,
  FileStack2 as FileStackIcon,
  FileSymlink2 as FileSymlinkIcon,
  FileTerminal as FileTerminalIcon,
  FileText2 as FileTextIcon2,
  FileType2 as FileTypeIcon,
  FileUp as FileUpIcon,
  FileUpload as FileUploadIcon,
  FileVideo as FileVideoIcon,
  FileVolume as FileVolumeIcon,
  FileWarning as FileWarningIcon,
  FileXIcon as FileXIcon2,
  File as FileIcon,
  Files,
  Film,
  Filter as FilterIcon,
  Flag,
  Flame,
  Flashlight,
  FlaskConical,
  FlaskRound,
  FlipHorizontal,
  FlipVertical,
  Flower2,
  Focus,
  Folder,
  FolderOpen,
  FormInput,
  Forward,
  Frown,
  FunctionSquare,
  Gamepad2,
  Gauge,
  Gavel,
  Gem,
  Ghost,
  Gift,
  GitBranch,
  GitCommit,
  GitFork,
  GitMerge,
  GitPullRequest,
  Github,
  Gitlab,
  GlassWater,
  Glasses,
  Globe2,
  GraduationCap,
  Grid,
  GripHorizontal,
  GripVertical,
  Hammer,
  HandMetal,
  HardDrive,
  HardHat,
  Hash,
  Haze,
  Headphones,
  Heart,
  HeartCrack,
  HeartOff,
  HeartPulse,
  HelpCircle,
  Hexagon,
  Highlighter,
  History,
  Home,
  Hourglass,
  IceCream,
  Image,
  ImageOff,
  Import,
  Inbox,
  Indent,
  IndianRupee,
  Infinity as InfinityIcon,
  Info,
  Instagram,
  Italic,
  JapaneseYen,
  Joystick,
  Key,
  Keyboard,
  Laptop,
  Laugh,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LayoutList,
  LayoutPanelLeft,
  LayoutPanelTop,
  LayoutTemplate,
  Leaf,
  Library,
  LifeBuoy,
  Lightbulb,
  LightbulbOff,
  LineChart,
  Link,
  Link2,
  Linkedin,
  List,
  ListChecks,
  ListMinus,
  ListOrdered,
  ListPlus,
  ListTodo,
  ListVideo,
  ListX,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Luggage,
  Magnet,
  Mail,
  MailCheck,
  MailMinus,
  MailOpen,
  MailPlus,
  MailQuestion,
  MailSearch,
  MailWarning,
  MailX,
  Mails,
  Map,
  MapPin,
  MapPinned,
  Maximize2,
  Medal,
  Megaphone,
  Meh,
  Menu,
  MessageCircle,
  MessageSquare as MessageSquareIcon,
  Mic,
  MicOff,
  Microscope,
  Microwave,
  Milestone,
  Minimize2,
  Minus,
  MinusCircle,
  MinusSquare,
  Monitor,
  Moon,
  MoreHorizontal,
  MoreVertical,
  Mountain,
  Mouse,
  MousePointer2,
  Move,
  Move3d,
  MoveDiagonal,
  MoveHorizontal,
  MoveVertical,
  Music,
  Music2,
  Music3,
  Music4,
  Navigation,
  Network,
  Newspaper,
  Octagon,
  Option,
  Outdent,
  Package,
  Package2,
  PackageCheck,
  PackageMinus,
  PackageOpen,
  PackagePlus,
  PackageSearch,
  PackageX,
  PaintBucket,
  Paintbrush,
  Paintbrush2,
  Palette,
  Palmtree,
  PanelBottom,
  PanelLeft,
  PanelRight,
  PanelTop,
  Paperclip,
  PartyPopper,
  Pause,
  PauseCircle,
  PauseOctagon,
  PenTool,
  Pencil,
  Percent,
  PersonStanding,
  Phone,
  PhoneCall,
  PhoneForwarded,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  PhoneOutgoing,
  PieChart,
  PiggyBank,
  Pin,
  Pipette,
  Pizza,
  Plane,
  Play as PlayIcon,
  PlayCircle,
  Plug2,
  Plus as PlusIcon,
  PlusCircle,
  PlusSquare,
  Pocket,
  Podcast,
  Pointer,
  PoundSterling,
  Power,
  PowerOff,
  Presentation,
  Printer,
  Puzzle,
  QrCode,
  Quote,
  Radio,
  RadioReceiver,
  RectangleHorizontal,
  RectangleVertical,
  Recycle,
  Redo2,
  RefreshCcw,
  RefreshCw,
  Refrigerator,
  Regex,
  Repeat1,
  Repeat2,
  Reply,
  Rewind,
  Rocket,
  RockingChair,
  RotateCcw,
  RotateCw,
  Rss,
  Ruler,
  RussianRuble,
  Sailboat,
  Save,
  Scale,
  Scaling,
  Scan,
  ScanFace,
  ScanLine,
  School,
  School2,
  Scissors,
  ScreenShare,
  ScreenShareOff,
  Scroll,
  Search as SearchIcon,
  SearchCheck,
  SearchSlash,
  SearchX,
  Send,
  SeparatorHorizontal,
  SeparatorVertical,
  Server,
  Settings,
  Settings2,
  Share,
  Share2,
  Sheet,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldClose,
  ShieldOff,
  Ship,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Shovel,
  ShowerHead,
  Shrink,
  Shrub,
  Shuffle,
  Sigma,
  Signal,
  SignalHigh,
  SignalLow,
  SignalMedium,
  SignalZero,
  Siren,
  SkipBack,
  SkipForward,
  Skull,
  Slack,
  Slash,
  Sliders,
  Smartphone,
  Smile,
  Snowflake,
  Sofa,
  SortAsc,
  SortDesc,
  Speaker,
  Spline,
  Split,
  SprayCan,
  Sprout,
  Square,
  SquareStack,
  Star as StarIcon,
  StarHalf,
  StarOff,
  Stethoscope,
  Sticker,
  StickyNote,
  StopCircle,
  StretchHorizontal,
  StretchVertical,
  Strikethrough,
  Subscript,
  Sun,
  SunDim,
  SunMedium,
  SunMoon,
  SunSnow,
  Sunrise,
  Sunset,
  Superscript,
  SwatchBook,
  SwissFranc,
  SwitchCamera,
  Sword,
  Swords,
  Syringe,
  Table,
  Table2,
  Tablet,
  Tag,
  Tags,
  Target,
  Tent,
  Terminal,
  TerminalSquare,
  TestTube2,
  TestTubes,
  TextCursor,
  TextCursorInput,
  TextQuote,
  TextSelect,
  Theater,
  Thermometer,
  ThermometerSnowflake,
  ThermometerSun,
  ThumbsDown,
  ThumbsUp,
  Ticket,
  Timer,
  TimerOff,
  ToggleLeft,
  ToggleRight,
  Tornado,
  Touchpad,
  TowerControl,
  ToyBrick,
  Train,
  Trash,
  Trash2,
  TreeDeciduous,
  TreePine,
  Trees,
  Trello,
  TrendingDown,
  TrendingUp,
  Triangle,
  Trophy,
  Truck,
  Tv2,
  Twitch,
  Twitter,
  Type,
  Umbrella,
  Underline,
  Undo2,
  Unlink,
  Unlink2,
  Unlock,
  Upload as UploadIcon,
  User,
  UserCheck,
  UserCog,
  UserMinus,
  UserPlus,
  UserSearch,
  UserX,
  Users as UsersIcon,
  Utensils,
  UtensilsCrossed,
  Variable,
  Vault,
  Vegan,
  VenetianMask,
  Verified,
  Vibrate,
  Video,
  VideoOff,
  View,
  Voicemail,
  Volume,
  Volume1,
  Volume2,
  VolumeX,
  Wallet,
  Wand2,
  Watch,
  Waves,
  Webcam,
  Webhook,
  Wifi,
  WifiOff,
  Wind,
  Wine,
  Wrench,
  X as XIcon,
  XCircle,
  XOctagon,
  XSquare,
  Youtube,
  Zap,
  ZapOff,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { 
  Bar as RBar,
  BarChart as RBarChart,
  Line as RLine,
  LineChart as RLineChart,
  Pie as RPie,
  PieChart as RPieChart,
  ResponsiveContainer as RResponsiveContainer,
  XAxis as RXAxis,
  YAxis as RYAxis,
  Tooltip as RTooltip,
  Legend as RLegend,
  Cell as RCell
} from 'recharts';
import { format, addDays, isToday, isTomorrow, isThisWeek, isAfter, isBefore, parseISO } from 'date-fns';
import './StudentPages.css';
import { useNavigate } from 'react-router-dom';

// Note: TypeScript types removed for JS build

const StudentCourses = () => {
  const navigate = useNavigate();
  // Refs
  const fileInputRef = useRef(null);
  const noteEditorRef = useRef(null);
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMaterialType, setSelectedMaterialType] = useState('all');
  const [dateRange, setDateRange] = useState({ 
    start: null, 
    end: null 
  });
  
  // State for new discussion
  const [newDiscussion, setNewDiscussion] = useState({
    title: '',
    content: '',
    isPinned: false,
    isResolved: false
  });
  
  // State for new note
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    tags: []
  });
  
  // State for new resource
  const [newResource, setNewResource] = useState({
    title: '',
    type: 'link',
    url: '',
    description: '',
    category: ''
  });
  
  // State for UI
  const [isAddingDiscussion, setIsAddingDiscussion] = useState(false);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loadingCourse, setLoadingCourse] = useState(false);
  const [activeReply, setActiveReply] = useState(null);
  const [replyContent, setReplyContent] = useState('');
  const [activeDiscussion, setActiveDiscussion] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedInstructor, setSelectedInstructor] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [notesByCourse, setNotesByCourse] = useState({});
  // Course-level search/sort
  const [courseSortBy, setCourseSortBy] = useState('progress'); // progress | name | instructor
  const [courseOrder, setCourseOrder] = useState('desc'); // asc | desc
  
  // State for calendar
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  
  // State for progress tracking
  const [studyGoals, setStudyGoals] = useState([
    { id: 1, name: 'Weekly Study Hours', target: 15, current: 8, unit: 'hours' },
    { id: 2, name: 'Assignment Completion', target: 100, current: 75, unit: '%' },
    { id: 3, name: 'Reading Progress', target: 10, current: 4, unit: 'chapters' },
  ]);

  // Derived: filtered and sorted courses
  // Courses data (move above filteredCourses to avoid TDZ errors)
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: 'Advanced Mathematics',
      code: 'MATH301',
      instructor: 'Dr. Sarah Johnson',
      credits: 4,
      progress: 75,
      grade: 'A-',
      schedule: [
        { day: 'Monday', time: '09:00 AM - 10:30 AM', room: 'Room 101' },
        { day: 'Wednesday', time: '09:00 AM - 10:30 AM', room: 'Room 101' },
        { day: 'Friday', time: '09:00 AM - 10:30 AM', room: 'Room 101' }
      ],
      assignments: 12,
      completedAssignments: 9,
      nextClass: 'Today at 09:00 AM',
      materials: [
        { name: 'Lecture Notes - Week 8', type: 'pdf', size: '2.4 MB' },
        { name: 'Assignment 3', type: 'doc', size: '1.2 MB' },
        { name: 'Practice Problems', type: 'pdf', size: '3.1 MB' }
      ],
      announcements: [
        { title: 'Midterm Exam Schedule', date: '2024-01-15', content: 'Midterm exam will be held on January 25th' },
        { title: 'New Assignment Posted', date: '2024-01-12', content: 'Assignment 4 is now available' }
      ]
    },
    {
      id: 2,
      name: 'Physics Laboratory',
      code: 'PHYS201',
      instructor: 'Prof. Michael Chen',
      credits: 3,
      progress: 82,
      grade: 'A',
      schedule: [
        { day: 'Tuesday', time: '02:00 PM - 05:00 PM', room: 'Lab 201' },
        { day: 'Thursday', time: '02:00 PM - 05:00 PM', room: 'Lab 201' }
      ],
      assignments: 8,
      completedAssignments: 7,
      nextClass: 'Tomorrow at 02:00 PM',
      materials: [
        { name: 'Lab Manual', type: 'pdf', size: '5.2 MB' },
        { name: 'Safety Guidelines', type: 'pdf', size: '1.8 MB' }
      ],
      announcements: [
        { title: 'Lab Equipment Update', date: '2024-01-10', content: 'New equipment has been installed' }
      ]
    },
    {
      id: 3,
      name: 'Computer Science Fundamentals',
      code: 'CS101',
      instructor: 'Dr. Emily Rodriguez',
      credits: 4,
      progress: 68,
      grade: 'B+',
      schedule: [
        { day: 'Monday', time: '11:00 AM - 12:30 PM', room: 'Room 205' },
        { day: 'Wednesday', time: '11:00 AM - 12:30 PM', room: 'Room 205' },
        { day: 'Friday', time: '11:00 AM - 12:30 PM', room: 'Room 205' }
      ],
      assignments: 15,
      completedAssignments: 10,
      nextClass: 'Today at 11:00 AM',
      materials: [
        { name: 'Programming Basics', type: 'pdf', size: '4.1 MB' },
        { name: 'Code Examples', type: 'zip', size: '2.8 MB' }
      ],
      announcements: []
    }
  ]);

  const filteredCourses = React.useMemo(() => {
    const q = (searchTerm || '').toLowerCase();
    const list = courses.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.instructor || '').toLowerCase().includes(q)
    );
    const dir = courseOrder === 'asc' ? 1 : -1;
    list.sort((a,b) => {
      if (courseSortBy === 'name') return a.name.localeCompare(b.name) * dir;
      if (courseSortBy === 'instructor') return (a.instructor || '').localeCompare(b.instructor || '') * dir;
      // progress default
      return (a.progress - b.progress) * dir;
    });
    return list;
  }, [courses, searchTerm, courseSortBy, courseOrder]);
  
  // State for course analytics
  const [analytics, setAnalytics] = useState({
    attendance: 92,
    participation: 88,
    assignmentAvg: 85,
    quizAvg: 78,
    overallGrade: 'B+',
    trend: [
      { week: 'Week 1', grade: 78 },
      { week: 'Week 2', grade: 82 },
      { week: 'Week 3', grade: 80 },
      { week: 'Week 4', grade: 85 },
      { week: 'Week 5', grade: 88 },
      { week: 'Week 6', grade: 90 },
      { week: 'Current', grade: 92 },
    ],
    categoryBreakdown: [
      { name: 'Assignments', value: 35, total: 40, color: '#4f46e5' },
      { name: 'Quizzes', value: 25, total: 30, color: '#06b6d4' },
      { name: 'Exams', value: 25, total: 30, color: '#10b981' },
      { name: 'Participation', value: 5, total: 10, color: '#f59e0b' },
    ],
  });
  
  // State for certificate
  const [certificate, setCertificate] = useState({
    isEligible: true,
    completionDate: new Date(),
    downloadUrl: '#',
    shareUrl: '#',
  });
  // Sample data with enhanced structure
  

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'grade-a';
    if (grade.startsWith('B')) return 'grade-b';
    if (grade.startsWith('C')) return 'grade-c';
    return 'grade-d';
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return '📄';
      case 'doc': return '📝';
      case 'zip': return '📦';
      default: return '📄';
    }
  };

  const getTypeColor = (type) => {
    if (type === 'pdf') return '#ef4444';
    if (type === 'doc') return '#2563eb';
    if (type === 'zip') return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className="student-courses">
      <motion.div 
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>My Courses</h1>
          <p>Manage your enrolled courses and track progress</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard/student/timetable')}>
            <Calendar size={16} />
            View Schedule
          </button>
          <button className="btn btn-primary" onClick={() => setViewMode('grid')}>
            <BookOpen size={16} />
            Browse Courses
          </button>
        </div>
      </motion.div>

      {!selectedCourse ? (
        <>
        {/* Controls */}
        <div className="course-controls">
          <div className="search">
            <span className="icon">🔍</span>
            <input placeholder="Search courses..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select value={courseSortBy} onChange={(e) => setCourseSortBy(e.target.value)}>
              <option value="progress">Sort by Progress</option>
              <option value="name">Sort by Name</option>
              <option value="instructor">Sort by Instructor</option>
            </select>
            <select value={courseOrder} onChange={(e) => setCourseOrder(e.target.value)}>
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>
        {/* Quick Stats Cards */}
        <div className="course-stats-grid">
          {(() => {
            const totalCourses = courses.length;
            const inProgress = courses.filter(c => c.progress < 100).length;
            const completedAssignments = courses.reduce((s, c) => s + (c.completedAssignments || 0), 0);
            const todays = courses.filter(c => (c.nextClass || '').toLowerCase().includes('today')).length;
            return (
              <>
                <div className="course-stat-card">
                  <div className="label">Total Courses</div>
                  <div className="value">{totalCourses}</div>
                </div>
                <div className="course-stat-card">
                  <div className="label">In Progress</div>
                  <div className="value">{inProgress}</div>
                </div>
                <div className="course-stat-card">
                  <div className="label">Completed Assignments</div>
                  <div className="value">{completedAssignments}</div>
                </div>
                <div className="course-stat-card">
                  <div className="label">Today's Classes</div>
                  <div className="value">{todays}</div>
                </div>
              </>
            );
          })()}
        </div>

        {/* Courses Grid */}
        <div className="courses-grid">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              className="course-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                setLoadingCourse(true);
                setSelectedCourse(course);
                setActiveTab('overview');
                setTimeout(() => setLoadingCourse(false), 300);
              }}
            >
              <div className="course-header">
                <div className="course-info">
                  <h3>{course.name}</h3>
                  <p>{course.code} • {course.instructor}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`tag-pill ${/lab/i.test(course.name) ? 'lab' : 'core'}`}>{/lab/i.test(course.name) ? 'Lab' : 'Core'}</span>
                  <div className={`course-grade ${getGradeColor(course.grade)}`}>{course.grade}</div>
                </div>
              </div>

              <div className="course-stats">
                <div className="stat-item"><Users size={16} /><span>{course.credits} Credits</span></div>
                <div className="stat-item"><FileText size={16} /><span>{course.completedAssignments}/{course.assignments} Assignments</span></div>
                <div className="stat-item"><Clock size={16} /><span>{course.nextClass}</span></div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="progress-ring" style={{ '--p': course.progress }}>
                  <div className="ring-label">{course.progress}%</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="course-actions" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  onClick={(e) => { e.stopPropagation(); setSelectedCourse(course); setActiveTab('materials'); }}
                  aria-label="Continue learning"
                  title="Continue learning"
                >
                  <Play size={14} />
                  Continue
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  onClick={(e) => { e.stopPropagation(); setSelectedCourse(course); setActiveTab('overview'); }}
                  aria-label="View details"
                  title="View details"
                >
                  <Eye size={14} />
                  Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        </>
      ) : (
        <motion.div 
          className="course-detail"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {loadingCourse && (
            <div style={{ padding: 12, marginBottom: 12, border: '1px dashed var(--border-color)', borderRadius: 12, color: 'var(--text-secondary)' }}>
              Loading course...
            </div>
          )}
          <div className="course-detail-header" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 12, alignItems: 'center' }}>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => setSelectedCourse(null)}
            >
              ← Back
            </button>
            <div className="course-title" style={{ minWidth: 0 }}>
              <h2 style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selectedCourse.name}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{selectedCourse.code} • {selectedCourse.instructor}</p>
            </div>
            <div className={`course-grade ${getGradeColor(selectedCourse.grade)}`}>
              {selectedCourse.grade}
            </div>
          </div>

          <div className="course-tabs" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, marginBottom: 8 }}>
            {['overview', 'materials', 'assignments', 'announcements', 'notes'].map(tab => (
              <button
                key={tab}
                className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="course-content">
            {activeTab === 'overview' && (
              <div className="overview-content">
                <div className="overview-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  <div className="overview-card">
                    <h3>Course Progress</h3>
                    <div className="progress-circle">
                      <div className="circle-progress" style={{'--progress': selectedCourse.progress}}>
                        <span>{selectedCourse.progress}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="overview-card">
                    <h3>Schedule</h3>
                    <div className="schedule-list" style={{ display: 'grid', gap: 8 }}>
                      {selectedCourse.schedule.map((item, index) => (
                        <div key={index} className="schedule-item">
                          <div className="schedule-day">{item.day}</div>
                          <div className="schedule-details">
                            <div>{item.time}</div>
                            <div>{item.room}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="overview-card">
                    <h3>Assignment Status</h3>
                    <div className="assignment-stats">
                      <div className="stat">
                        <CheckCircle className="stat-icon completed" />
                        <div>
                          <div className="stat-number">{selectedCourse.completedAssignments}</div>
                          <div className="stat-label">Completed</div>
                        </div>
                      </div>
                      <div className="stat">
                        <Clock className="stat-icon pending" />
                        <div>
                          <div className="stat-number">{selectedCourse.assignments - selectedCourse.completedAssignments}</div>
                          <div className="stat-label">Pending</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
                      <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/student/assignments')}>Open Assignments</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="materials-content">
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                  <select value={selectedMaterialType} onChange={(e) => setSelectedMaterialType(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                    <option value="all">All Types</option>
                    <option value="pdf">PDF</option>
                    <option value="doc">DOC</option>
                    <option value="zip">ZIP</option>
                  </select>
                </div>
                <div className="materials-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  {selectedCourse.materials.filter(m => selectedMaterialType === 'all' || m.type === selectedMaterialType).map((material, index) => (
                    <div key={index} className="action-card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: getTypeColor(material.type) + '1a',
                        color: getTypeColor(material.type),
                        border: '1px solid ' + getTypeColor(material.type) + '33'
                      }}>
                        {getFileIcon(material.type)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ margin: 0, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{material.name}</h4>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 12 }}>{material.size}</p>
                      </div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-secondary btn-sm" title="Preview" onClick={() => window.alert(`Previewing ${material.name}`)}>
                          <Eye size={14} />
                        </button>
                        <button className="btn btn-primary btn-sm" title="Download" onClick={() => {
                          const link = document.createElement('a');
                          link.href = '#';
                          link.download = material.name;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}>
                          <Download size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'assignments' && (
              <div className="assignments-content">
                <div className="assignments-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  {Array.from({length: selectedCourse.assignments}, (_, i) => {
                    const due = new Date(Date.now() + (i * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString();
                    const completed = i < selectedCourse.completedAssignments;
                    const color = completed ? '#10b981' : '#f59e0b';
                    return (
                      <div key={i} className="action-card" style={{ display: 'flex', flexDirection: 'column', gap: 8, borderColor: color + '33', boxShadow: `0 6px 18px ${color}14` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h4 style={{ margin: 0 }}>Assignment {i + 1}</h4>
                          <span className="status-badge" style={{ background: color + '1a', color: 'var(--text-primary)', border: '1px solid ' + color + '33', padding: '2px 8px', borderRadius: 999 }}>{completed ? 'Completed' : 'Pending'}</span>
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Due: {due}</div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button className="btn btn-primary btn-sm">{completed ? 'View' : 'Start'}</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'announcements' && (
              <div className="announcements-content">
                {selectedCourse.announcements.length > 0 ? (
                  <div className="announcements-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
                    {selectedCourse.announcements.map((announcement, index) => (
                      <div key={index} className="action-card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h4 style={{ margin: 0 }}>{announcement.title}</h4>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {new Date(announcement.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{announcement.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <p>No announcements yet</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default StudentCourses;