
import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [language, setLanguage] = useState('ko')
  const [activeTab, setActiveTab] = useState('hotels')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [checkInFocused, setCheckInFocused] = useState(false)
  const [checkOutFocused, setCheckOutFocused] = useState(false)
  const [carDateFocused, setCarDateFocused] = useState(false)
  const [carDate2Focused, setCarDate2Focused] = useState(false)
  const [guests, setGuests] = useState({ rooms: 1, adults: 2, children: 0 })
  const [flightType, setFlightType] = useState('round-trip')
  const [directFlight, setDirectFlight] = useState(false)
  const [departure, setDeparture] = useState('')
  const [arrival, setArrival] = useState('')
  const [flightAdults, setFlightAdults] = useState(1)
  const [flightChildren, setFlightChildren] = useState(0)
  const [flightClass, setFlightClass] = useState('economy')
  const [flightDepartureDate, setFlightDepartureDate] = useState('')
  const [flightReturnDate, setFlightReturnDate] = useState('')
  const [showFlightDepartureCalendar, setShowFlightDepartureCalendar] = useState(false)
  const [showFlightReturnCalendar, setShowFlightReturnCalendar] = useState(false)
  const [flightDepartureMonth, setFlightDepartureMonth] = useState(12)
  const [flightReturnMonth, setFlightReturnMonth] = useState(12)
  const [flightDepartureYear, setFlightDepartureYear] = useState(2025)
  const [flightReturnYear, setFlightReturnYear] = useState(2025)
  const flightDepartureCalendarRef = useRef(null)
  const flightReturnCalendarRef = useRef(null)
  const flightDepartureInputRef = useRef(null)
  const flightReturnInputRef = useRef(null)
  const [showFlightGuestDropdown, setShowFlightGuestDropdown] = useState(false)
  const flightGuestDropdownRef = useRef(null)
  const flightGuestButtonRef = useRef(null)
  const [flightLocation, setFlightLocation] = useState('')
  const [flightDepartureTime, setFlightDepartureTime] = useState('am')
  const [flightReturnTime1, setFlightReturnTime1] = useState('am')
  const [flightReturnTime2, setFlightReturnTime2] = useState('pm')
  const [carType, setCarType] = useState('round-trip')
  const [carDeparture, setCarDeparture] = useState('')
  const [carArrival, setCarArrival] = useState('')
  const [carAdults, setCarAdults] = useState(1)
  const [carChildren, setCarChildren] = useState(0)
  const [carClass, setCarClass] = useState('economy')
  const [carLocation, setCarLocation] = useState('')
  const [carPickupLocation, setCarPickupLocation] = useState('')
  const [carReturnLocationPlace, setCarReturnLocationPlace] = useState('')
  const [carTime1, setCarTime1] = useState('am')
  const [carTime2, setCarTime2] = useState('am')
  const [carPickupTime, setCarPickupTime] = useState('10:00')
  const [carReturnTime, setCarReturnTime] = useState('10:00')
  const [carReturnLocation, setCarReturnLocation] = useState('same')
  const [showCarReturnDropdown, setShowCarReturnDropdown] = useState(false)
  const [carLicenseCountry, setCarLicenseCountry] = useState('베트남')
  const [carDate, setCarDate] = useState('')
  const [showCarCalendar, setShowCarCalendar] = useState(false)
  const [carMonth, setCarMonth] = useState(12)
  const [carYear, setCarYear] = useState(2025)
  const carCalendarRef = useRef(null)
  const carDateInputRef = useRef(null)
  const [carDate2, setCarDate2] = useState('')
  const [showCarCalendar2, setShowCarCalendar2] = useState(false)
  const [carMonth2, setCarMonth2] = useState(12)
  const [carYear2, setCarYear2] = useState(2025)
  const carCalendar2Ref = useRef(null)
  const carDate2InputRef = useRef(null)
  const [carAge, setCarAge] = useState(18)
  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false)
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false)
  const [checkInMonth, setCheckInMonth] = useState(12)
  const [checkOutMonth, setCheckOutMonth] = useState(12)
  const [checkInYear, setCheckInYear] = useState(2025)
  const [checkOutYear, setCheckOutYear] = useState(2025)
  const checkInCalendarRef = useRef(null)
  const checkOutCalendarRef = useRef(null)
  const checkInInputRef = useRef(null)
  const checkOutInputRef = useRef(null)
  const carReturnDropdownRef = useRef(null)
  const carReturnButtonRef = useRef(null)
  const [showGuestDropdown, setShowGuestDropdown] = useState(false)
  const guestDropdownRef = useRef(null)
  const guestButtonRef = useRef(null)

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showCheckInCalendar &&
        checkInCalendarRef.current &&
        checkInInputRef.current &&
        !checkInCalendarRef.current.contains(event.target) &&
        !checkInInputRef.current.contains(event.target)
      ) {
        setShowCheckInCalendar(false)
      }
      
      if (
        showCheckOutCalendar &&
        checkOutCalendarRef.current &&
        checkOutInputRef.current &&
        !checkOutCalendarRef.current.contains(event.target) &&
        !checkOutInputRef.current.contains(event.target)
      ) {
        setShowCheckOutCalendar(false)
      }

      if (
        showCarReturnDropdown &&
        carReturnDropdownRef.current &&
        carReturnButtonRef.current &&
        !carReturnDropdownRef.current.contains(event.target) &&
        !carReturnButtonRef.current.contains(event.target)
      ) {
        setShowCarReturnDropdown(false)
      }

      if (
        showCarCalendar &&
        carCalendarRef.current &&
        carDateInputRef.current &&
        !carCalendarRef.current.contains(event.target) &&
        !carDateInputRef.current.contains(event.target)
      ) {
        setShowCarCalendar(false)
      }

      if (
        showCarCalendar2 &&
        carCalendar2Ref.current &&
        carDate2InputRef.current &&
        !carCalendar2Ref.current.contains(event.target) &&
        !carDate2InputRef.current.contains(event.target)
      ) {
        setShowCarCalendar2(false)
      }

      if (
        showGuestDropdown &&
        guestDropdownRef.current &&
        guestButtonRef.current &&
        !guestDropdownRef.current.contains(event.target) &&
        !guestButtonRef.current.contains(event.target)
      ) {
        setShowGuestDropdown(false)
      }

      if (
        showFlightDepartureCalendar &&
        flightDepartureCalendarRef.current &&
        flightDepartureInputRef.current &&
        !flightDepartureCalendarRef.current.contains(event.target) &&
        !flightDepartureInputRef.current.contains(event.target)
      ) {
        setShowFlightDepartureCalendar(false)
      }
      
      if (
        showFlightReturnCalendar &&
        flightReturnCalendarRef.current &&
        flightReturnInputRef.current &&
        !flightReturnCalendarRef.current.contains(event.target) &&
        !flightReturnInputRef.current.contains(event.target)
      ) {
        setShowFlightReturnCalendar(false)
      }

      if (
        showFlightGuestDropdown &&
        flightGuestDropdownRef.current &&
        flightGuestButtonRef.current &&
        !flightGuestDropdownRef.current.contains(event.target) &&
        !flightGuestButtonRef.current.contains(event.target)
      ) {
        setShowFlightGuestDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showCheckInCalendar, showCheckOutCalendar, showCarReturnDropdown, showCarCalendar, showCarCalendar2, showGuestDropdown, showFlightDepartureCalendar, showFlightReturnCalendar, showFlightGuestDropdown])

  const popularDestinations = [
    { ko: '서울 호텔', en: 'Seoul Hotels', zh: '首尔酒店' },
    { ko: '도쿄 호텔', en: 'Tokyo Hotels', zh: '东京酒店' },
    { ko: '강릉 호텔', en: 'Gangneung Hotels', zh: '江陵酒店' },
    { ko: '다낭 호텔', en: 'Da Nang Hotels', zh: '岘港酒店' },
    { ko: '방콕 호텔', en: 'Bangkok Hotels', zh: '曼谷酒店' },
    { ko: '경주 호텔', en: 'Gyeongju Hotels', zh: '庆州酒店' },
    { ko: '푸꾸옥 호텔', en: 'Phu Quoc Hotels', zh: '富国岛酒店' },
    { ko: '타무닝 호텔', en: 'Tamuning Hotels', zh: '塔穆宁酒店' },
    { ko: '호치민 호텔', en: 'Ho Chi Minh Hotels', zh: '胡志明市酒店' },
    { ko: '후쿠오카 호텔', en: 'Fukuoka Hotels', zh: '福冈酒店' },
    { ko: '오사카 호텔', en: 'Osaka Hotels', zh: '大阪酒店' },
    { ko: '속초 호텔', en: 'Sokcho Hotels', zh: '束草酒店' },
    { ko: '서귀포시 호텔', en: 'Seogwipo Hotels', zh: '西归浦酒店' },
    { ko: '냐짱 호텔', en: 'Nha Trang Hotels', zh: '芽庄酒店' },
    { ko: '홍콩 호텔', en: 'Hong Kong Hotels', zh: '香港酒店' },
    { ko: '상하이 호텔', en: 'Shanghai Hotels', zh: '上海酒店' },
    { ko: '교토 호텔', en: 'Kyoto Hotels', zh: '京都酒店' },
    { ko: '부산 호텔', en: 'Busan Hotels', zh: '釜山酒店' },
    { ko: '제주시 호텔', en: 'Jeju Hotels', zh: '济州酒店' },
    { ko: '삿포로 호텔', en: 'Sapporo Hotels', zh: '札幌酒店' },
    { ko: '인천 호텔', en: 'Incheon Hotels', zh: '仁川酒店' },
    { ko: '타이베이 호텔', en: 'Taipei Hotels', zh: '台北酒店' },
    { ko: '여수 호텔', en: 'Yeosu Hotels', zh: '丽水酒店' },
    { ko: '나고야 호텔', en: 'Nagoya Hotels', zh: '名古屋酒店' },
    { ko: '하노이 호텔', en: 'Hanoi Hotels', zh: '河内酒店' }
  ]

  const overseasDestinations = [
    { ko: '마카오 호텔', en: 'Macau Hotels', zh: '澳门酒店' },
    { ko: '시드니 호텔', en: 'Sydney Hotels', zh: '悉尼酒店' },
    { ko: '치앙마이 호텔', en: 'Chiang Mai Hotels', zh: '清迈酒店' },
    { ko: '호놀룰루 호텔', en: 'Honolulu Hotels', zh: '火奴鲁鲁酒店' },
    { ko: '런던 호텔', en: 'London Hotels', zh: '伦敦酒店' },
    { ko: '덴파사르 호텔', en: 'Denpasar Hotels', zh: '登巴萨酒店' },
    { ko: '로마 호텔', en: 'Rome Hotels', zh: '罗马酒店' },
    { ko: '우붓 호텔', en: 'Ubud Hotels', zh: '乌布酒店' },
    { ko: '오사카부 호텔', en: 'Osaka Prefecture Hotels', zh: '大阪府酒店' },
    { ko: '팡라오 호텔', en: 'Panglao Hotels', zh: '邦劳岛酒店' },
    { ko: '파타야 호텔', en: 'Pattaya Hotels', zh: '芭堤雅酒店' },
    { ko: '뉴욕 호텔', en: 'New York Hotels', zh: '纽约酒店' },
    { ko: '코타키나발루 호텔', en: 'Kota Kinabalu Hotels', zh: '哥打基纳巴鲁酒店' },
    { ko: '라푸라푸 시티 호텔', en: 'Lapu-Lapu City Hotels', zh: '拉普拉普市酒店' },
    { ko: '캄란 호텔', en: 'Cam Ranh Hotels', zh: '金兰湾酒店' },
    { ko: '호이안 호텔', en: 'Hoi An Hotels', zh: '会安酒店' },
    { ko: '후쿠오카현 호텔', en: 'Fukuoka Prefecture Hotels', zh: '福冈县酒店' },
    { ko: '유후 시 호텔', en: 'Yufu Hotels', zh: '由布市酒店' },
    { ko: '파리 호텔', en: 'Paris Hotels', zh: '巴黎酒店' },
    { ko: '세부 시티 호텔', en: 'Cebu City Hotels', zh: '宿务市酒店' },
    { ko: '마쓰야마 호텔', en: 'Matsuyama Hotels', zh: '松山酒店' },
    { ko: '바르셀로나 호텔', en: 'Barcelona Hotels', zh: '巴塞罗那酒店' },
    { ko: '벳푸 호텔', en: 'Beppu Hotels', zh: '别府酒店' },
    { ko: '나하 호텔', en: 'Naha Hotels', zh: '那霸酒店' },
    { ko: '도쿄도 호텔', en: 'Tokyo Prefecture Hotels', zh: '东京都酒店' }
  ]


  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Search:', { activeTab, checkIn, checkOut, guests })
  }

  const swapDepartureArrival = () => {
    const temp = departure
    setDeparture(arrival)
    setArrival(temp)
  }

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekdays = ['일', '월', '화', '수', '목', '금', '토']
    const weekday = weekdays[date.getDay()]
    return `${month}월 ${day}일(${weekday})`
  }

  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  const getTomorrowDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  const increaseRooms = () => {
    setGuests(prev => ({ ...prev, rooms: prev.rooms + 1 }))
  }

  const decreaseRooms = () => {
    setGuests(prev => ({ ...prev, rooms: Math.max(1, prev.rooms - 1) }))
  }

  const increaseAdults = () => {
    setGuests(prev => ({ ...prev, adults: prev.adults + 1 }))
  }

  const decreaseAdults = () => {
    setGuests(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))
  }

  const increaseChildren = () => {
    setGuests(prev => ({ ...prev, children: prev.children + 1 }))
  }

  const decreaseChildren = () => {
    setGuests(prev => ({ ...prev, children: Math.max(0, prev.children - 1) }))
  }

  const increaseFlightAdults = () => {
    setFlightAdults(prev => prev + 1)
  }

  const decreaseFlightAdults = () => {
    setFlightAdults(prev => Math.max(1, prev - 1))
  }

  const increaseFlightChildren = () => {
    setFlightChildren(prev => prev + 1)
  }

  const decreaseFlightChildren = () => {
    setFlightChildren(prev => Math.max(0, prev - 1))
  }

  const increaseCarAdults = () => {
    setCarAdults(prev => prev + 1)
  }

  const decreaseCarAdults = () => {
    setCarAdults(prev => Math.max(1, prev - 1))
  }

  const increaseCarChildren = () => {
    setCarChildren(prev => prev + 1)
  }

  const decreaseCarChildren = () => {
    setCarChildren(prev => Math.max(0, prev - 1))
  }

  const handleDateFocus = (e, type) => {
    if (type === 'checkIn') {
      setShowCheckInCalendar(true)
      setShowCheckOutCalendar(false)
    } else {
      setShowCheckOutCalendar(true)
      setShowCheckInCalendar(false)
    }
  }

  const handleDateSelect = (day, month, type) => {
    let currentYear
    if (type === 'checkIn') {
      currentYear = checkInYear
    } else if (type === 'checkOut') {
      currentYear = checkOutYear
    } else if (type === 'flightDeparture') {
      currentYear = flightDepartureYear
    } else if (type === 'flightReturn') {
      currentYear = flightReturnYear
    }
    
    const selectedDate = `${currentYear}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    if (type === 'checkIn') {
      setCheckIn(selectedDate)
      setShowCheckInCalendar(false)
    } else if (type === 'checkOut') {
      setCheckOut(selectedDate)
      setShowCheckOutCalendar(false)
    } else if (type === 'flightDeparture') {
      setFlightDepartureDate(selectedDate)
      if (flightType === 'round-trip' && !flightReturnDate) {
        setShowFlightDepartureCalendar(false)
        setShowFlightReturnCalendar(true)
      } else {
        setShowFlightDepartureCalendar(false)
      }
    } else if (type === 'flightReturn') {
      setFlightReturnDate(selectedDate)
      setShowFlightReturnCalendar(false)
    }
  }

  const handleMonthChange = (direction, type) => {
    if (type === 'checkIn') {
      if (direction === 'next') {
        if (checkInMonth === 12) {
          setCheckInMonth(1)
          setCheckInYear(prev => prev + 1)
        } else {
          setCheckInMonth(prev => prev + 1)
        }
      } else {
        if (checkInMonth === 1) {
          setCheckInMonth(12)
          setCheckInYear(prev => prev - 1)
        } else {
          setCheckInMonth(prev => prev - 1)
        }
      }
    } else if (type === 'checkOut') {
      if (direction === 'next') {
        if (checkOutMonth === 12) {
          setCheckOutMonth(1)
          setCheckOutYear(prev => prev + 1)
        } else {
          setCheckOutMonth(prev => prev + 1)
        }
      } else {
        if (checkOutMonth === 1) {
          setCheckOutMonth(12)
          setCheckOutYear(prev => prev - 1)
        } else {
          setCheckOutMonth(prev => prev - 1)
        }
      }
    } else if (type === 'flightDeparture') {
      if (direction === 'next') {
        if (flightDepartureMonth === 12) {
          setFlightDepartureMonth(1)
          setFlightDepartureYear(prev => prev + 1)
        } else {
          setFlightDepartureMonth(prev => prev + 1)
        }
      } else {
        if (flightDepartureMonth === 1) {
          setFlightDepartureMonth(12)
          setFlightDepartureYear(prev => prev - 1)
        } else {
          setFlightDepartureMonth(prev => prev - 1)
        }
      }
    } else if (type === 'flightReturn') {
      if (direction === 'next') {
        if (flightReturnMonth === 12) {
          setFlightReturnMonth(1)
          setFlightReturnYear(prev => prev + 1)
        } else {
          setFlightReturnMonth(prev => prev + 1)
        }
      } else {
        if (flightReturnMonth === 1) {
          setFlightReturnMonth(12)
          setFlightReturnYear(prev => prev - 1)
        } else {
          setFlightReturnMonth(prev => prev - 1)
        }
      }
    } else if (type === 'car') {
      if (direction === 'next') {
        if (carMonth === 12) {
          setCarMonth(1)
          setCarYear(prev => prev + 1)
        } else {
          setCarMonth(prev => prev + 1)
        }
      } else {
        if (carMonth === 1) {
          setCarMonth(12)
          setCarYear(prev => prev - 1)
        } else {
          setCarMonth(prev => prev - 1)
        }
      }
    } else if (type === 'car2') {
      if (direction === 'next') {
        if (carMonth2 === 12) {
          setCarMonth2(1)
          setCarYear2(prev => prev + 1)
        } else {
          setCarMonth2(prev => prev + 1)
        }
      } else {
        if (carMonth2 === 1) {
          setCarMonth2(12)
          setCarYear2(prev => prev - 1)
        } else {
          setCarMonth2(prev => prev - 1)
        }
      }
    }
  }

  const handleCarDateSelect = (day, month) => {
    const selectedDate = `${carYear}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    setCarDate(selectedDate)
    setShowCarCalendar(false)
  }

  const handleCarDateSelect2 = (day, month) => {
    const selectedDate = `${carYear2}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    setCarDate2(selectedDate)
    setShowCarCalendar2(false)
  }

  const renderCalendar = (type) => {
    let currentMonth, currentYear, selectedDate
    if (type === 'checkIn') {
      currentMonth = checkInMonth
      currentYear = checkInYear
      selectedDate = checkIn
    } else if (type === 'checkOut') {
      currentMonth = checkOutMonth
      currentYear = checkOutYear
      selectedDate = checkOut
    } else if (type === 'flightDeparture') {
      currentMonth = flightDepartureMonth
      currentYear = flightDepartureYear
      selectedDate = flightDepartureDate
    } else if (type === 'flightReturn') {
      currentMonth = flightReturnMonth
      currentYear = flightReturnYear
      selectedDate = flightReturnDate
    }
    
    // 윤년 계산
    const isLeapYear = (year) => {
      return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
    }
    
    // 각 월의 일수 정의
    const daysInMonthMap = {
      1: 31,   // 1월: 31일
      2: isLeapYear(currentYear) ? 29 : 28,   // 2월: 윤년이면 29일, 아니면 28일
      3: 31,   // 3월: 31일
      4: 30,   // 4월: 30일
      5: 31,   // 5월: 31일
      6: 30,   // 6월: 30일
      7: 31,   // 7월: 31일
      8: 31,   // 8월: 31일
      9: 30,   // 9월: 30일
      10: 31,  // 10월: 31일
      11: 30,  // 11월: 30일
      12: 31   // 12월: 31일
    }
    
    const daysInMonth = daysInMonthMap[currentMonth]
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    
    // 첫 번째 날의 요일 계산 (동적)
    const firstDay = new Date(currentYear, currentMonth - 1, 1)
    const firstDayOfWeek = firstDay.getDay()
    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
    
    return (
      <div className="custom-calendar">
        <div className="calendar-header">
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('prev', type)}
          >
            ←
          </button>
          <span className="calendar-month-year">{currentYear}년 {monthNames[currentMonth - 1]}</span>
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('next', type)}
          >
            →
          </button>
        </div>
        <div className="calendar-weekdays">
          <div className="calendar-weekday">일</div>
          <div className="calendar-weekday">월</div>
          <div className="calendar-weekday">화</div>
          <div className="calendar-weekday">수</div>
          <div className="calendar-weekday">목</div>
          <div className="calendar-weekday">금</div>
          <div className="calendar-weekday">토</div>
        </div>
        <div className="calendar-days">
          {/* 첫 번째 날짜 전 빈 칸들 */}
          {Array.from({ length: firstDayOfWeek }, (_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}
          {days.map((day) => {
            const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
            const isSelected = selectedDate === dateStr
            
            return (
              <div
                key={day}
                className={`calendar-day ${isSelected ? 'selected' : ''}`}
                onClick={() => handleDateSelect(day, currentMonth, type)}
              >
                {day}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderCarCalendar = () => {
    const currentMonth = carMonth
    const currentYear = carYear
    const selectedDate = carDate
    
    // 윤년 계산
    const isLeapYear = (year) => {
      return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
    }
    
    // 각 월의 일수 정의
    const daysInMonthMap = {
      1: 31,   // 1월: 31일
      2: isLeapYear(currentYear) ? 29 : 28,   // 2월: 윤년이면 29일, 아니면 28일
      3: 31,   // 3월: 31일
      4: 30,   // 4월: 30일
      5: 31,   // 5월: 31일
      6: 30,   // 6월: 30일
      7: 31,   // 7월: 31일
      8: 31,   // 8월: 31일
      9: 30,   // 9월: 30일
      10: 31,  // 10월: 31일
      11: 30,  // 11월: 30일
      12: 31   // 12월: 31일
    }
    
    const daysInMonth = daysInMonthMap[currentMonth]
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    
    // 첫 번째 날의 요일 계산 (동적)
    const firstDay = new Date(currentYear, currentMonth - 1, 1)
    const firstDayOfWeek = firstDay.getDay()
    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
    
    return (
      <div className="custom-calendar">
        <div className="calendar-header">
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('prev', 'car')}
          >
            ←
          </button>
          <span className="calendar-month-year">{currentYear}년 {monthNames[currentMonth - 1]}</span>
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('next', 'car')}
          >
            →
          </button>
        </div>
        <div className="calendar-weekdays">
          <div className="calendar-weekday">일</div>
          <div className="calendar-weekday">월</div>
          <div className="calendar-weekday">화</div>
          <div className="calendar-weekday">수</div>
          <div className="calendar-weekday">목</div>
          <div className="calendar-weekday">금</div>
          <div className="calendar-weekday">토</div>
        </div>
        <div className="calendar-days">
          {/* 첫 번째 날짜 전 빈 칸들 */}
          {Array.from({ length: firstDayOfWeek }, (_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}
          {days.map((day) => {
            const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
            const isSelected = selectedDate === dateStr

  return (
              <div
                key={day}
                className={`calendar-day ${isSelected ? 'selected' : ''}`}
                onClick={() => handleCarDateSelect(day, currentMonth)}
              >
                {day}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderCarCalendar2 = () => {
    const currentMonth = carMonth2
    const currentYear = carYear2
    const selectedDate = carDate2
    
    // 윤년 계산
    const isLeapYear = (year) => {
      return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
    }
    
    // 각 월의 일수 정의
    const daysInMonthMap = {
      1: 31,   // 1월: 31일
      2: isLeapYear(currentYear) ? 29 : 28,   // 2월: 윤년이면 29일, 아니면 28일
      3: 31,   // 3월: 31일
      4: 30,   // 4월: 30일
      5: 31,   // 5월: 31일
      6: 30,   // 6월: 30일
      7: 31,   // 7월: 31일
      8: 31,   // 8월: 31일
      9: 30,   // 9월: 30일
      10: 31,  // 10월: 31일
      11: 30,  // 11월: 30일
      12: 31   // 12월: 31일
    }
    
    const daysInMonth = daysInMonthMap[currentMonth]
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    
    // 첫 번째 날의 요일 계산 (동적)
    const firstDay = new Date(currentYear, currentMonth - 1, 1)
    const firstDayOfWeek = firstDay.getDay()
    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
    
    return (
      <div className="custom-calendar">
        <div className="calendar-header">
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('prev', 'car2')}
          >
            ←
          </button>
          <span className="calendar-month-year">{currentYear}년 {monthNames[currentMonth - 1]}</span>
          <button 
            className="calendar-nav-btn"
            onClick={() => handleMonthChange('next', 'car2')}
          >
            →
          </button>
        </div>
        <div className="calendar-weekdays">
          <div className="calendar-weekday">일</div>
          <div className="calendar-weekday">월</div>
          <div className="calendar-weekday">화</div>
          <div className="calendar-weekday">수</div>
          <div className="calendar-weekday">목</div>
          <div className="calendar-weekday">금</div>
          <div className="calendar-weekday">토</div>
        </div>
        <div className="calendar-days">
          {/* 첫 번째 날짜 전 빈 칸들 */}
          {Array.from({ length: firstDayOfWeek }, (_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}
          {days.map((day) => {
            const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
            const isSelected = selectedDate === dateStr
            
            return (
              <div
                key={day}
                className={`calendar-day ${isSelected ? 'selected' : ''}`}
                onClick={() => handleCarDateSelect2(day, currentMonth)}
              >
                {day}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
            <img src="/fire.png" alt="WithTravel logo" className="logo-icon" />
            <h1>WithTravel</h1>
          </div>
          <nav className="nav">
            <a href="#hotels" className="nav-link">
              {language === 'ko' ? '호텔' : language === 'en' ? 'Hotels' : '酒店'}
            </a>
            <a href="#flights" className="nav-link">
              {language === 'ko' ? '항공권' : language === 'en' ? 'Flights' : '机票'}
            </a>
            <a href="#cars" className="nav-link">
              {language === 'ko' ? '렌터카' : language === 'en' ? 'Cars' : '租车'}
            </a>
            <a href="#browse" className="nav-link">
              {language === 'ko' ? '둘러보기' : language === 'en' ? 'Browse' : '浏览'}
            </a>
          </nav>
          <div className="header-actions">
            <button className="login-btn">
              {language === 'ko' ? '로그인' : language === 'en' ? 'Login' : '登录'}
            </button>
            <button className="signup-btn">
              {language === 'ko' ? '회원가입' : language === 'en' ? 'Sign up' : '注册'}
            </button>
            <div className="language-select-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="language-select-arrow"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
              <select 
                className="language-select"
                value={language === 'ko' ? '한국어' : language === 'en' ? 'English' : '日本語'}
                onChange={(e) => {
                  const selectedLang = e.target.value
                  if (selectedLang === '한국어') setLanguage('ko')
                  else if (selectedLang === 'English') setLanguage('en')
                  else if (selectedLang === '日本語') setLanguage('zh')
                }}
              >
                <option>한국어</option>
                <option>English</option>
                <option>日本語</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <video
          className="hero-video"
          src="/WithTravel_video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
        <div className="hero-container">
          <h2 className="hero-title">
            {language === 'ko'
              ? '설렘은 키우고, 준비는 간편하게'
              : language === 'en'
              ? 'Search hundreds of travel sites at once'
              : '一次搜索数百个旅游网站'}
          </h2>
          
          {/* Search Tabs */}
          <div className="search-tabs">
            <button 
              className={`tab ${activeTab === 'hotels' ? 'active' : ''}`}
              onClick={() => setActiveTab('hotels')}
            >
              {language === 'ko' ? '호텔' : language === 'en' ? 'Hotels' : '酒店'}
            </button>
            <button 
              className={`tab ${activeTab === 'flights' ? 'active' : ''}`}
              onClick={() => setActiveTab('flights')}
            >
              {language === 'ko' ? '항공권' : language === 'en' ? 'Flights' : '机票'}
            </button>
            <button 
              className={`tab ${activeTab === 'cars' ? 'active' : ''}`}
              onClick={() => setActiveTab('cars')}
            >
              {language === 'ko' ? '렌터카' : language === 'en' ? 'Cars' : '租车'}
            </button>
          </div>

          {/* Search Form */}
          <form className="search-form" onSubmit={handleSearch}>
            {activeTab === 'hotels' ? (
              <>
                <div className="search-input-group">
                  <input 
                    type="text" 
                    className="search-input destination-input"
                    placeholder={
                      language === 'ko'
                        ? '목적지 또는 호텔명'
                        : language === 'en'
                        ? 'Destination or hotel name'
                        : '目的地或酒店名称'
                    }
                  />
                </div>
                <div className="search-input-group date-input-wrapper">
                  <input 
                    ref={checkInInputRef}
                    type="text" 
                    className="search-input date-input"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    onFocus={(e) => {
                      setCheckInFocused(true)
                      setShowCheckInCalendar(true)
                      setShowCheckOutCalendar(false)
                    }}
                    onBlur={() => setCheckInFocused(false)}
                    onClick={(e) => {
                      setCheckInFocused(true)
                      setShowCheckInCalendar(true)
                      setShowCheckOutCalendar(false)
                    }}
                    placeholder={language === 'ko' ? '연도-월-일' : 'YYYY-MM-DD'}
                  />
                  <label className="date-label">
                    {language === 'ko' ? '체크인' : language === 'en' ? 'Check-in' : '入住'}
                  </label>
                  {showCheckInCalendar && (
                    <div ref={checkInCalendarRef} className="calendar-container">
                      {renderCalendar('checkIn')}
                    </div>
                  )}
                </div>
                <span className="date-separator">~</span>
                <div className="search-input-group date-input-wrapper">
                  <input 
                    ref={checkOutInputRef}
                    type="text" 
                    className="search-input date-input"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    onFocus={(e) => {
                      setCheckOutFocused(true)
                      setShowCheckOutCalendar(true)
                      setShowCheckInCalendar(false)
                    }}
                    onBlur={() => setCheckOutFocused(false)}
                    onClick={(e) => {
                      setCheckOutFocused(true)
                      setShowCheckOutCalendar(true)
                      setShowCheckInCalendar(false)
                    }}
                    placeholder={language === 'ko' ? '연도-월-일' : 'YYYY-MM-DD'}
                  />
                  <label className="date-label">
                    {language === 'ko' ? '체크아웃' : language === 'en' ? 'Check-out' : '退房'}
                  </label>
                  {showCheckOutCalendar && (
                    <div ref={checkOutCalendarRef} className="calendar-container">
                      {renderCalendar('checkOut')}
                    </div>
                  )}
                </div>
                <div className="search-input-group guest-selector-wrapper">
                  <button
                    ref={guestButtonRef}
                    type="button"
                    className="guest-selector-button"
                    onClick={() => setShowGuestDropdown(!showGuestDropdown)}
                  >
                    <span>
                      {language === 'ko' 
                        ? `객실 ${guests.rooms}, 성인 ${guests.adults}, 어린이 ${guests.children}`
                        : language === 'en'
                        ? `Rooms ${guests.rooms}, Adults ${guests.adults}, Children ${guests.children}`
                        : `房间 ${guests.rooms}, 成人 ${guests.adults}, 儿童 ${guests.children}`}
                    </span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      strokeWidth={1.5} 
                      stroke="currentColor" 
                      className="dropdown-arrow-icon"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                  {showGuestDropdown && (
                    <div ref={guestDropdownRef} className="guest-dropdown">
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '객실' : language === 'en' ? 'Rooms' : '房间'}
                        </div>
                        <div className="counter-controls">
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={decreaseRooms}
                            disabled={guests.rooms <= 1}
                          >
                            -
                          </button>
                          <span className="counter-value">{guests.rooms}</span>
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={increaseRooms}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '성인' : language === 'en' ? 'Adults' : '成人'}
                        </div>
                        <div className="counter-controls">
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={decreaseAdults}
                            disabled={guests.adults <= 1}
                          >
                            -
                          </button>
                          <span className="counter-value">{guests.adults}</span>
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={increaseAdults}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '어린이' : language === 'en' ? 'Children' : '儿童'}
                        </div>
                        <div className="counter-controls">
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={decreaseChildren}
                            disabled={guests.children <= 0}
                          >
                            -
                          </button>
                          <span className="counter-value">{guests.children}</span>
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={increaseChildren}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : activeTab === 'flights' ? (
              <>
                <div className="flight-type-radio-group">
                  <label className="flight-type-radio">
                    <input 
                      type="radio"
                      name="flightType"
                      value="round-trip"
                      checked={flightType === 'round-trip'}
                      onChange={(e) => setFlightType(e.target.value)}
                    />
                    <span>{language === 'ko' ? '왕복' : 'Round-trip'}</span>
                  </label>
                  <label className="flight-type-radio">
                    <input 
                      type="radio"
                      name="flightType"
                      value="one-way"
                      checked={flightType === 'one-way'}
                      onChange={(e) => setFlightType(e.target.value)}
                    />
                    <span>{language === 'ko' ? '편도' : 'One-way'}</span>
                  </label>
                  <label className="flight-type-radio">
                    <input 
                      type="radio"
                      name="flightType"
                      value="multi-city"
                      checked={flightType === 'multi-city'}
                      onChange={(e) => setFlightType(e.target.value)}
                    />
                    <span>{language === 'ko' ? '다구간' : 'Multi-city'}</span>
                  </label>
                  <label className="direct-flight-checkbox">
                    <input 
                      type="checkbox"
                      checked={directFlight}
                      onChange={(e) => setDirectFlight(e.target.checked)}
                    />
                    <span>{language === 'ko' ? '직항' : 'Direct'}</span>
                  </label>
                </div>
                <div className="search-input-group">
                  <input 
                    type="text" 
                    className="search-input"
                    placeholder={language === 'ko' ? '출발지' : 'Departure'}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                  />
                </div>
                <div className="swap-icon-container">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="swap-icon"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 6L3 10.5m0 0L7.5 15M3 10.5h18m0 0L16.5 15m4.5-4.5L16.5 6"
                    />
                  </svg>
                </div>
                <div className="search-input-group">
                  <input 
                    type="text" 
                    className="search-input"
                    placeholder={language === 'ko' ? '도착지' : 'Arrival'}
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                  />
                </div>
                <div className="search-input-group date-range-wrapper">
                  <input 
                    ref={flightDepartureInputRef}
                    type="text" 
                    className="search-input date-range-input"
                    value={flightType === 'round-trip' && flightDepartureDate && flightReturnDate 
                      ? `${formatDateForDisplay(flightDepartureDate)} - ${formatDateForDisplay(flightReturnDate)}`
                      : flightDepartureDate 
                        ? formatDateForDisplay(flightDepartureDate)
                        : ''}
                    onChange={(e) => {}}
                    onFocus={(e) => {
                      if (flightType === 'round-trip' && flightDepartureDate && !flightReturnDate) {
                        setShowFlightReturnCalendar(true)
                        setShowFlightDepartureCalendar(false)
                      } else {
                        setShowFlightDepartureCalendar(true)
                        setShowFlightReturnCalendar(false)
                      }
                    }}
                    onClick={(e) => {
                      if (flightType === 'round-trip' && flightDepartureDate && !flightReturnDate) {
                        setShowFlightReturnCalendar(true)
                        setShowFlightDepartureCalendar(false)
                      } else {
                        setShowFlightDepartureCalendar(true)
                        setShowFlightReturnCalendar(false)
                      }
                    }}
                    placeholder={language === 'ko' ? '날짜 선택' : 'Select date'}
                    readOnly
                  />
                  {showFlightDepartureCalendar && (
                    <div ref={flightDepartureCalendarRef} className="calendar-container">
                      {renderCalendar('flightDeparture')}
                    </div>
                  )}
                  {showFlightReturnCalendar && (
                    <div ref={flightReturnCalendarRef} className="calendar-container">
                      {renderCalendar('flightReturn')}
                    </div>
                  )}
                </div>
                <div className="search-input-group guest-selector-wrapper">
                  <button
                    ref={flightGuestButtonRef}
                    type="button"
                    className="guest-selector-button"
                    onClick={() => setShowFlightGuestDropdown(!showFlightGuestDropdown)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="guest-icon"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                    <span className="guest-selector-text">
                      <span className="guest-count">
                        {language === 'ko' 
                          ? `탑승객 ${flightAdults + flightChildren}명`
                          : language === 'en'
                          ? `${flightAdults + flightChildren} Passenger${flightAdults + flightChildren > 1 ? 's' : ''}`
                          : `${flightAdults + flightChildren} 乘客`}
                      </span>
                      <span className="seat-class">
                        {language === 'ko' 
                          ? flightClass === 'economy' ? '일반석' : flightClass === 'business' ? '비즈니스석' : '일등석'
                          : language === 'en'
                          ? flightClass === 'economy' ? 'Economy' : flightClass === 'business' ? 'Business' : 'First'
                          : flightClass === 'economy' ? '经济舱' : flightClass === 'business' ? '商务舱' : '头等舱'}
                      </span>
                    </span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      strokeWidth={1.5} 
                      stroke="currentColor" 
                      className="dropdown-arrow-icon"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                  {showFlightGuestDropdown && (
                    <div ref={flightGuestDropdownRef} className="guest-dropdown">
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '성인' : language === 'en' ? 'Adults' : '成人'}
                        </div>
                        <div className="counter-controls">
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={decreaseFlightAdults}
                            disabled={flightAdults <= 1}
                          >
                            -
                          </button>
                          <span className="counter-value">{flightAdults}</span>
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={increaseFlightAdults}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '어린이' : language === 'en' ? 'Children' : '儿童'}
                        </div>
                        <div className="counter-controls">
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={decreaseFlightChildren}
                            disabled={flightChildren <= 0}
                          >
                            -
                          </button>
                          <span className="counter-value">{flightChildren}</span>
                          <button 
                            type="button" 
                            className="counter-btn"
                            onClick={increaseFlightChildren}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="guest-control">
                        <div className="guest-label">
                          {language === 'ko' ? '좌석 등급' : language === 'en' ? 'Class' : '座位等级'}
                        </div>
                        <div className="counter-controls">
                          <select 
                            value={flightClass}
                            onChange={(e) => setFlightClass(e.target.value)}
                            className="class-select"
                          >
                            <option value="economy">{language === 'ko' ? '일반석' : language === 'en' ? 'Economy' : '经济舱'}</option>
                            <option value="business">{language === 'ko' ? '비즈니스석' : language === 'en' ? 'Business' : '商务舱'}</option>
                            <option value="first">{language === 'ko' ? '일등석' : language === 'en' ? 'First' : '头等舱'}</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : activeTab === 'cars' ? (
              <>
                <div className="car-return-toggle-wrapper">
                  <label className="car-return-toggle-label">
                    <input
                      type="checkbox"
                      className="car-return-toggle-checkbox"
                      checked={carReturnLocation === 'different'}
                      onChange={(e) => setCarReturnLocation(e.target.checked ? 'different' : 'same')}
                    />
                    <span className="car-return-toggle-text">
                      {language === 'ko' ? '인수지점과 다른 지점으로 반납' : language === 'en' ? 'Return at different location' : '在不同地点还车'}
                    </span>
                  </label>
                </div>
                <div className="car-search-fields-row">
                  <div className="search-input-group">
                    <input 
                      type="text" 
                      className="search-input"
                      placeholder={
                        language === 'ko'
                          ? '공항, 도시, 역, 지역, 상권으로 검색'
                          : language === 'en'
                          ? 'Search by airport, city, station, region, commercial area'
                          : '按机场、城市、车站、地区、商业区搜索'
                      }
                      value={carLocation}
                      onChange={(e) => setCarLocation(e.target.value)}
                    />
                    <label className="date-label" style={{ top: '0.5rem', left: '1rem' }}>
                      {language === 'ko' ? '인수장소' : language === 'en' ? 'Pickup Location' : '取车地点'}
                    </label>
                  </div>
                  <div className="search-input-group">
                    <input 
                      ref={carDateInputRef}
                      type="text" 
                      className="search-input date-input"
                      value={carDate}
                      onChange={(e) => setCarDate(e.target.value)}
                      onFocus={(e) => {
                        setCarDateFocused(true)
                        setShowCarCalendar(true)
                      }}
                      onBlur={() => setCarDateFocused(false)}
                      onClick={(e) => {
                        setCarDateFocused(true)
                        setShowCarCalendar(true)
                      }}
                      placeholder={language === 'ko' ? '인수날짜 연도-월-일' : language === 'en' ? 'Pickup Date YYYY-MM-DD' : '取车日期 YYYY-MM-DD'}
                    />
                    {showCarCalendar && (
                      <div ref={carCalendarRef} className="calendar-container">
                        {renderCarCalendar()}
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : null}
          </form>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        {/* Intro Section */}
        <section className="intro-section">
          <h3 className="section-title">
            {language === 'ko'
              ? 'WithTravel을 이용해 할인된 가격에 깔끔한 호텔을 만나보세요!'
              : language === 'en'
              ? 'Find clean hotels at discounted prices with WithTravel!'
              : '通过 WithTravel 以优惠价格预订干净舒适的酒店！'}
          </h3>
          <p className="section-description">
            {language === 'ko' 
              ? '이 랜딩페이지를 통해 항공권을 예약하면 전 세계 항공사의 실시간 최저가를 한눈에 비교할 수 있어 가장 합리적인 가격으로 여행을 준비할 수 있습니다. 복잡한 절차 없이 몇 번의 클릭만으로 빠르고 간편하게 예약이 가능하며, 신용카드, 간편결제 등 다양한 결제 수단을 지원해 누구나 편리하게 이용할 수 있습니다. 또한 철저한 보안 시스템으로 개인정보와 결제 정보가 안전하게 보호되며, 시즌별 할인, 프로모션, 전용 쿠폰 등 다양한 혜택을 통해 여행 비용을 더욱 절약할 수 있습니다. 예약 변경 및 취소도 간편하게 처리할 수 있어 일정이 변해도 부담 없이 이용할 수 있습니다.'
              : language === 'en'
              ? 'By booking flights through this landing page, you can compare real-time lowest prices from airlines worldwide at a glance, allowing you to prepare for your trip at the most reasonable prices. You can make reservations quickly and easily with just a few clicks without complicated procedures, and various payment methods such as credit cards and easy payments are supported, making it convenient for everyone to use. In addition, personal information and payment information are safely protected through a thorough security system, and you can save even more on travel costs through various benefits such as seasonal discounts, promotions, and exclusive coupons. You can easily change and cancel reservations, so you can use it without burden even if your schedule changes.'
              : '通过此着陆页预订机票，您可以一目了然地比较全球各航空公司的实时最低价格，以最实惠的价格规划旅程。无需复杂步骤，只需点击几次即可快速完成预订，并支持信用卡与多种便捷支付方式，任何人都能轻松使用。完善的安全系统可保护您的个人信息和支付信息安全，配合季节折扣、促销和专属优惠券等多种福利，进一步节省旅行费用。预订变更与取消也非常方便，即使行程有变也能无负担地使用。'}
          </p>
        </section>

        {/* Tips Section */}
        <section className="tips-section">
          <h3 className="section-title">
            {language === 'ko'
              ? 'WithTravel에서 호텔 예약 시 팁'
              : language === 'en'
              ? 'Tips for booking hotels with WithTravel'
              : '使用 WithTravel 预订酒店的小贴士'}
          </h3>
          <div className="tips-grid">
            <div className="tip-card">
              <h4 className="tip-title">
                {language === 'ko'
                  ? '가성비 호텔 찾기'
                  : language === 'en'
                  ? 'Find value hotels'
                  : '寻找高性价比酒店'}
              </h4>
              <p className="tip-description">
                {language === 'ko' 
                  ? '우리 페이지에서 호텔을 예약하면 전 세계 다양한 숙소를 실시간 최저가로 비교할 수 있어 예산과 취향에 맞는 숙소를 손쉽게 찾을 수 있습니다.'
                  : language === 'en'
                  ? 'By booking hotels on our page, you can compare various accommodations worldwide at real-time lowest prices, making it easy to find accommodations that match your budget and preferences.'
                  : '在我们的页面预订酒店时，可以实时比较全球各地的多种住宿价格，轻松找到符合您预算和喜好的理想住宿。'}
              </p>
            </div>
            <div className="tip-card">
              <h4 className="tip-title">
                {language === 'ko'
                  ? 'WithTravel을 이용해보세요!'
                  : language === 'en'
                  ? 'Try WithTravel!'
                  : '试试 WithTravel！'}
              </h4>
              <p className="tip-description">
                {language === 'ko' 
                  ? '사용자 리뷰와 평점을 통해 신뢰도 높은 선택이 가능하며, 간편한 예약 시스템으로 빠르고 편리하게 이용할 수 있습니다.'
                  : language === 'en'
                  ? 'You can make reliable choices through user reviews and ratings, and use it quickly and conveniently with an easy booking system.'
                  : '通过用户评论和评分，您可以做出更可靠的选择，并借助简洁的预订流程快速便捷地完成预订。'}
              </p>
            </div>
            <div className="tip-card">
              <h4 className="tip-title">
                {language === 'ko'
                  ? '다양한 위치 탐색하기'
                  : language === 'en'
                  ? 'Explore various locations'
                  : '探索更多目的地选项'}
              </h4>
              <p className="tip-description">
                {language === 'ko' 
                  ? 'WithTravel에서는 호텔이 많은 지역의 경우, 목적지 지역 내의 모든 선택지를 살펴볼 수 있도록 안내합니다. 동일한 지역 내에서도 호텔마다 요금과 편의성이 크게 다를 수 있기 때문입니다.'
                  : language === 'en'
                  ? 'WithTravel guides you to explore all options within your destination area for regions with many hotels. This is because rates and convenience can vary significantly between hotels even within the same area.'
                  : '在酒店选择较多的地区，WithTravel 会引导您查看目的地内的所有选项，因为即使在同一地区，不同酒店的价格和便利程度也可能差异很大。'}
              </p>
            </div>
          </div>
          <div className="hotel-highlights">
            <div className="hotel-card">
              <img
                src="/Hôtel_Ritz.jpg"
                alt="Ritz Paris exterior"
                className="hotel-image"
              />
              <h4 className="hotel-name">
                {language === 'ko' ? '리츠 파리 (Ritz Paris)' : language === 'en' ? 'Ritz Paris' : '巴黎丽兹酒店 (Ritz Paris)'}
              </h4>
              <p className="hotel-price">
                <strong>{language === 'ko' ? '240,0000원' : language === 'en' ? '₩2,400,000' : '₩2,400,000'}</strong> {language === 'ko' ? '부터' : language === 'en' ? 'from' : '起'}
              </p>
            </div>
            <div className="hotel-card">
              <img
                src="/치프리아니.jpg"
                alt="Belmond Hotel Cipriani exterior"
                className="hotel-image"
              />
              <h4 className="hotel-name">
                {language === 'ko' ? '벨몬드 치프리아니 (Belmond Hotel Cipriani)' : language === 'en' ? 'Belmond Hotel Cipriani' : '贝尔蒙德奇普里亚尼酒店 (Belmond Hotel Cipriani)'}
              </h4>
              <p className="hotel-price">
                <strong>{language === 'ko' ? '160,0000원' : language === 'en' ? '₩1,600,000' : '₩1,600,000'}</strong> {language === 'ko' ? '부터' : language === 'en' ? 'from' : '起'}
              </p>
            </div>
            <div className="hotel-card">
              <img
                src="/시그니엘.jpg"
                alt="Signiel Seoul exterior"
                className="hotel-image"
              />
              <h4 className="hotel-name-bold">
                {language === 'ko' ? '시그니엘 서울 (Signiel Seoul)' : language === 'en' ? 'Signiel Seoul' : '首尔新罗酒店 (Signiel Seoul)'}
              </h4>
              <p className="hotel-price">
                <strong>{language === 'ko' ? '560,000원' : language === 'en' ? '₩560,000' : '₩560,000'}</strong> {language === 'ko' ? '부터' : language === 'en' ? 'from' : '起'}
              </p>
            </div>
          </div>
        </section>

        {/* Popular Destinations */}
        <section className="destinations-section">
          <h3 className="section-title">
            {language === 'ko'
              ? 'WithTravel에서 저렴한 호텔 상품 비교'
              : language === 'en'
              ? 'Compare affordable hotel deals with WithTravel'
              : '在 WithTravel 比较优惠酒店价格'}
          </h3>
          <p className="section-subtitle">
            {language === 'ko'
              ? '호텔 및 기타 숙소를 최저가로 예약하세요'
              : language === 'en'
              ? 'Book hotels and other accommodations at the lowest prices'
              : '以最低价格预订酒店及其他各类住宿'}
          </p>
          
          <div className="destinations-grid">
            {popularDestinations.map((dest, index) => (
              <a key={index} href="#" className="destination-link">
                {language === 'ko' ? dest.ko : language === 'en' ? dest.en : dest.zh}
              </a>
            ))}
          </div>
        </section>

        {/* Overseas Destinations */}
        <section className="destinations-section">
          <h3 className="section-title">
            {language === 'ko'
              ? '전 세계의 완벽한 호텔을 검색하세요'
              : language === 'en'
              ? 'Search for perfect hotels worldwide'
              : '搜索全球理想酒店'}
          </h3>
          <p className="section-subtitle">
            {language === 'ko'
              ? '해외 호텔 검색'
              : language === 'en'
              ? 'International hotel search'
              : '海外酒店搜索'}
          </p>
          
          <div className="destinations-grid">
            {overseasDestinations.map((dest, index) => (
              <a key={index} href="#" className="destination-link">
                {language === 'ko' ? dest.ko : language === 'en' ? dest.en : dest.zh}
              </a>
            ))}
          </div>
        </section>

        {/* HotelsCombined style promo */}
        <section className="destinations-section">
          <h3 className="section-title">
            {language === 'ko'
              ? '지금, 전 세계 특가 호텔을 가장 합리적인 가격으로 만나보세요'
              : language === 'en'
              ? 'Discover special hotel deals worldwide at the most reasonable prices'
              : '立即以最合理的价格发现全球特价酒店'}
          </h3>
          <p className="section-description">
            {language === 'ko'
              ? '우리 사이트는 전 세계 호텔을 대상으로 최대 20% 할인 혜택이 적용된 요금으로 예약이 가능한 프리미엄 호텔 예약 플랫폼입니다. 불필요한 수수료 없이 투명한 가격으로, 더 합리적인 숙박 선택을 경험해 보세요.'
              : language === 'en'
              ? 'Our site is a premium hotel booking platform that allows you to book hotels worldwide at rates with up to 20% discount benefits. Experience more reasonable accommodation choices with transparent pricing without unnecessary fees.'
              : '我们的网站是一个优质酒店预订平台，可让您以最高 20% 的折扣优惠预订全球酒店。以透明价格，无需不必要的费用，体验更合理的住宿选择。'}
          </p>
        </section>

        {/* Footer CTA */}
        <section className="footer-cta">
          <p>
            {language === 'ko' 
              ? 'WithTravel에서 저렴한 호텔 상품을 검색하세요. 호텔 검색 기능을 통해 전 세계 모든 주요 여행지의 최저가 호텔 상품을 만나보세요. WithTravel에서는 수백 개의 호텔 예약 사이트를 검색하여 고객님께 딱 맞는 호텔을 찾아 예약하실 수 있도록 도와드립니다.'
              : language === 'en'
              ? 'Search for affordable hotel deals with WithTravel. Discover the lowest-priced hotel deals at all major travel destinations worldwide through our hotel search feature. WithTravel searches hundreds of hotel booking sites to help you find and book the perfect hotel for you.'
              : '在 WithTravel 搜索优惠酒店。通过酒店搜索功能，您可以找到全球主要旅游目的地的最低价酒店。WithTravel 会比对数百家酒店预订网站，帮助您找到并预订最适合您的那一家。'}
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-column">
              <h4 className="footer-column-title">
                {language === 'ko' ? '고객 문의' : language === 'en' ? 'Customer Service' : '客户咨询'}
              </h4>
              <ul className="footer-links">
                <li><a href="#">{language === 'ko' ? '고객센터' : language === 'en' ? 'Customer Center' : '客户中心'}</a></li>
                <li><a href="#">{language === 'ko' ? '서비스 보장제' : language === 'en' ? 'Service Guarantee' : '服务保障'}</a></li>
                <li><a href="#">{language === 'ko' ? '서비스 상세내용' : language === 'en' ? 'Service Details' : '服务详情'}</a></li>
              </ul>
              <div className="social-media-icons">
                <a href="#" className="social-icon" aria-label="Facebook">f</a>
                <a href="#" className="social-icon" aria-label="Instagram">📷</a>
                <a href="#" className="social-icon" aria-label="Naver Blog">N</a>
                <a href="#" className="social-icon" aria-label="YouTube">▶</a>
                <a href="#" className="social-icon" aria-label="KakaoTalk">💬</a>
                <a href="#" className="social-icon" aria-label="X">X</a>
              </div>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">
                {language === 'ko' ? '회사소개' : language === 'en' ? 'Company Introduction' : '公司介绍'}
              </h4>
              <ul className="footer-links">
                <li><a href="#">{language === 'ko' ? '위드프래블닷컴 소개' : language === 'en' ? 'WithTravel.com Introduction' : 'WithTravel.com 介绍'}</a></li>
                <li><a href="#">{language === 'ko' ? '뉴스룸' : language === 'en' ? 'Newsroom' : '新闻室'}</a></li>
                <li><a href="#">{language === 'ko' ? '채용' : language === 'en' ? 'Careers' : '招聘'}</a></li>
                <li><a href="#">{language === 'ko' ? '이용약관' : language === 'en' ? 'Terms of Use' : '使用条款'}</a></li>
                <li><a href="#">{language === 'ko' ? '개인정보 처리방침' : language === 'en' ? 'Privacy Policy' : '隐私政策'}</a></li>
                <li><a href="#">{language === 'ko' ? '위드프래블닷컴 그룹 정보' : language === 'en' ? 'WithTravel.com Group Information' : 'WithTravel.com 集团信息'}</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">
                {language === 'ko' ? '기타 서비스' : language === 'en' ? 'Other Services' : '其他服务'}
              </h4>
              <ul className="footer-links">
                <li><a href="#">IR</a></li>
                <li><a href="#">{language === 'ko' ? '위드프래블닷컴 리워드' : language === 'en' ? 'WithTravel.com Rewards' : 'WithTravel.com 奖励'}</a></li>
                <li><a href="#">{language === 'ko' ? '위드프래블닷컴 파트너제휴 플랫폼' : language === 'en' ? 'WithTravel.com Partner Affiliate Platform' : 'WithTravel.com 合作伙伴平台'}</a></li>
                <li><a href="#">{language === 'ko' ? '숙소 등록' : language === 'en' ? 'Accommodation Registration' : '住宿注册'}</a></li>
                <li><a href="#">{language === 'ko' ? '모든 호텔' : language === 'en' ? 'All Hotels' : '所有酒店'}</a></li>
                <li><a href="#">{language === 'ko' ? '액티비티 상품 제휴' : language === 'en' ? 'Activity Product Affiliates' : '活动产品合作'}</a></li>
                <li><a href="#">{language === 'ko' ? '보안' : language === 'en' ? 'Security' : '安全'}</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">
                {language === 'ko' ? '결제 방법' : language === 'en' ? 'Payment Methods' : '支付方式'}
              </h4>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">
              {language === 'ko' 
                ? 'Copyright © 2025 WithTravel Travel Singapore Pte. Ltd. All rights reserved.'
                : language === 'en'
                ? 'Copyright © 2025 WithTravel Travel Singapore Pte. Ltd. All rights reserved.'
                : '版权所有 © 2025 WithTravel Travel Singapore Pte. Ltd. 保留所有权利。'}
            </p>
            <p className="footer-legal">
              {language === 'ko' 
                ? '사이트 운영자: WithTravel Travel Singapore Pte. Ltd.'
                : language === 'en'
                ? 'Site Operator: WithTravel Travel Singapore Pte. Ltd.'
                : '网站运营商：WithTravel Travel Singapore Pte. Ltd.'}
            </p>
            <p className="footer-address">
              Unit No. #29-01, 30 Raffles Place, Singapore 048622
            </p>
            <p className="footer-contact">
              {language === 'ko' 
                ? '고객센터: 한국 1666 0060 해외 +822 6917 8777'
                : language === 'en'
                ? 'Customer Center: Korea 1666 0060 Overseas +822 6917 8777'
                : '客户中心：韩国 1666 0060 海外 +822 6917 8777'}
            </p>
            <p className="footer-disclaimer">
              {language === 'ko' 
                ? '위드프래블닷컴은 통신판매중개자이며, 통신판매의 당사자가 아닙니다. 상품의 예약, 이용 및 환불 등과 관련한 의무와 책임은 각 판매자에게 있습니다.'
                : language === 'en'
                ? 'WithTravel.com is a telecommunications sales intermediary and is not a party to telecommunications sales. The obligations and responsibilities related to product reservations, use, refunds, etc. are with each seller.'
                : 'WithTravel.com 是电信销售中介，不是电信销售的一方。与产品预订、使用和退款等相关的义务和责任由各销售商承担。'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
