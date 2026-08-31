import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  findUserByEmail,
  findUserByEnrollment,
  getUsers,
  saveUsers,
  hashString,
  createAndSendOtp,
} from '../../services/authService';
import { StudentUserRecord, StudentOrganization } from '../../types';
import {
  User,
  Mail,
  Phone,
  Hash,
  Calendar,
  GraduationCap,
  Building2,
  Layers,
  Shield,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const RegisterView: React.FC = () => {
  const { setCurrentView, isAuthenticated, setPendingAuthEmail, setActiveOtpNotice, addToast } = useApp();

  // If already authenticated, redirect to student dashboard
  React.useEffect(() => {
    if (isAuthenticated) {
      setCurrentView('dashboard');
    }
  }, [isAuthenticated, setCurrentView]);

  // Wizard Step: 1 = Personal, 2 = Academic, 3 = NCC/NSS, 4 = Account
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  // Step 1: Personal Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [enrollmentNumber, setEnrollmentNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other' | 'Prefer not to say'>('Male');

  // Step 2: Academic Details
  const [course, setCourse] = useState('B.Tech');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [year, setYear] = useState('1st Year');
  const [semester, setSemester] = useState('1st Semester');
  const [section, setSection] = useState('Section A');

  // Step 3: NCC / NSS Details
  const [organization, setOrganization] = useState<StudentOrganization>('NSS');
  const [membershipId, setMembershipId] = useState('');

  // Step 4: Account Details
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Inline Validation Errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Field validation helpers
  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Full Name
    const cleanName = fullName.trim();
    if (!cleanName) {
      newErrors.fullName = 'Full Name is required.';
    } else if (cleanName.length < 2) {
      newErrors.fullName = 'Full Name must be at least 2 characters.';
    } else if (!/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      newErrors.fullName = 'Name can only contain letters, spaces, dots, and hyphens.';
    }

    // College Email
    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail) {
      newErrors.email = 'College email address is required.';
    } else if (!emailRegex.test(cleanEmail)) {
      newErrors.email = 'Please enter a valid email format (e.g., student@college.edu.in).';
    } else {
      const existingUser = findUserByEmail(cleanEmail);
      if (existingUser) {
        newErrors.email = 'This email is already registered. Try logging in instead.';
      }
    }

    // Mobile Number (Indian standard: 10 digits starting with 6-9)
    const cleanMobile = mobile.trim();
    if (!cleanMobile) {
      newErrors.mobile = 'Mobile number is required.';
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      newErrors.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
    }

    // Enrollment Number
    const cleanEnrollment = enrollmentNumber.trim().toUpperCase();
    if (!cleanEnrollment) {
      newErrors.enrollmentNumber = 'Enrollment / Roll Number is required.';
    } else if (cleanEnrollment.length < 3) {
      newErrors.enrollmentNumber = 'Enrollment number is too short.';
    } else {
      const existingEnroll = findUserByEnrollment(cleanEnrollment);
      if (existingEnroll) {
        newErrors.enrollmentNumber = 'This enrollment number is already registered.';
      }
    }

    // Date of Birth
    if (!dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!course.trim()) newErrors.course = 'Course / Degree is required.';
    if (!branch.trim()) newErrors.branch = 'Branch / Department is required.';
    if (!year.trim()) newErrors.year = 'Academic Year is required.';
    if (!semester.trim()) newErrors.semester = 'Semester is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    // Step 3 (NCC/NSS) organization is always set; membershipId is optional
    setErrors({});
    return true;
  };

  const validateStep4 = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Password criteria: min 8, uppercase, lowercase, number, special character
    if (!password) {
      newErrors.password = 'Password is required.';
    } else {
      const hasUpper = /[A-Z]/.test(password);
      const hasLower = /[a-z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

      if (password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long.';
      } else if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
        newErrors.password =
          'Password must contain an uppercase letter, lowercase letter, number, and special character.';
      }
    }

    // Confirm Password
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm Password is required.';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    // Terms agreement
    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms of Service and Privacy Policy.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    } else if (currentStep === 3) {
      if (validateStep3()) setCurrentStep(4);
    }
  };

  const handlePrevStep = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep4()) return;

    setIsSubmitting(true);

    try {
      // 1. Hash password using SHA-256 Web Crypto
      const passwordHash = await hashString(password);

      const userId = `usr-student-${Date.now()}`;
      const cleanEmail = email.trim().toLowerCase();
      const cleanEnrollment = enrollmentNumber.trim().toUpperCase();

      const newStudent: StudentUserRecord = {
        id: userId,
        full_name: fullName.trim(),
        email: cleanEmail,
        mobile: mobile.trim(),
        role: 'STUDENT',
        enrollment_number: cleanEnrollment,
        date_of_birth: dateOfBirth,
        gender,
        course,
        branch,
        year,
        semester,
        section: section.trim() || 'Section A',
        organization,
        membership_id: membershipId.trim() || undefined,
        password_hash: passwordHash,
        email_verified: false,
        account_status: 'PENDING_VERIFICATION',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // 2. Persist new user in database
      const existingUsers = getUsers();
      existingUsers.push(newStudent);
      saveUsers(existingUsers);

      // 3. Generate and dispatch Email OTP (6 digits, hashed, 5 min expiry)
      const otpResult = await createAndSendOtp(userId, cleanEmail, 'EMAIL_VERIFICATION');

      // 4. Update Application Context
      setPendingAuthEmail(cleanEmail);
      setActiveOtpNotice({
        code: otpResult.otpCode,
        email: cleanEmail,
        purpose: 'EMAIL_VERIFICATION',
      });

      addToast(
        'success',
        'Account Created',
        'Please verify your email with the 6-digit code sent to activate your account.'
      );

      // 5. Navigate to /verify-email
      setCurrentView('verify-email');
    } catch (err) {
      addToast('error', 'Registration Error', 'An unexpected error occurred during account creation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score += 1;
    return score;
  };

  const strengthScore = getPasswordStrength();

  const stepsList = [
    { number: 1, label: 'Personal' },
    { number: 2, label: 'Academic' },
    { number: 3, label: 'NCC / NSS' },
    { number: 4, label: 'Account' },
    { number: 5, label: 'Verify' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl text-center space-y-2">
        <button
          type="button"
          onClick={() => setCurrentView('landing')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F] hover:text-blue-900 mb-1 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Brand Header */}
        <div
          onClick={() => setCurrentView('landing')}
          className="inline-flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center font-display font-extrabold text-base shadow-sm group-hover:bg-[#152a45] transition-colors">
            CS
          </div>
          <span className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
            Campus<span className="text-[#2E7D32]">Seva</span>
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Create Your Student Account
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Join CampusSeva and manage your NCC &amp; NSS activities digitally.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl space-y-6">
          
          {/* Progress Indicator */}
          <div className="border-b border-slate-100 pb-5">
            <div className="flex items-center justify-between relative">
              {stepsList.map((step) => {
                const isCompleted = step.number < currentStep;
                const isCurrent = step.number === currentStep;

                return (
                  <div key={step.number} className="flex flex-col items-center z-10">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                        isCompleted
                          ? 'bg-[#2E7D32] text-white shadow-xs'
                          : isCurrent
                          ? 'bg-[#1E3A5F] text-white ring-4 ring-blue-100 shadow-sm'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.number}
                    </div>
                    <span
                      className={`text-[11px] font-semibold mt-1.5 whitespace-nowrap ${
                        isCurrent
                          ? 'text-[#1E3A5F] font-bold'
                          : isCompleted
                          ? 'text-[#2E7D32]'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}

              {/* Progress Line */}
              <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-200 -z-0">
                <div
                  className="h-full bg-[#1E3A5F] transition-all duration-300"
                  style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Wizard Forms */}
          <form onSubmit={handleFormSubmit} noValidate>
            
            {/* STEP 1: PERSONAL INFORMATION */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="border-b border-slate-100 pb-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#1E3A5F]" />
                    <span>Step 1: Personal Details</span>
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Enter your official university student credentials.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label htmlFor="reg-full-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="reg-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                      errors.fullName ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* College Email */}
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-bold text-slate-700 mb-1">
                    College Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="student@college.edu.in"
                      className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                        errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                      }`}
                    />
                  </div>
                  {errors.email ? (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  ) : (
                    <p className="text-[10px] text-slate-400 mt-1">
                      Use your official college or institutional email address.
                    </p>
                  )}
                </div>

                {/* Mobile Number & Enrollment Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="reg-mobile" className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-mobile"
                        type="tel"
                        required
                        value={mobile}
                        maxLength={10}
                        onChange={(e) => {
                          setMobile(e.target.value.replace(/\D/g, ''));
                          if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: '' }));
                        }}
                        placeholder="10-digit number"
                        className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] font-mono transition-all ${
                          errors.mobile ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                        }`}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="reg-enrollment" className="block text-xs font-bold text-slate-700 mb-1">
                      Enrollment / Roll No <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-enrollment"
                        type="text"
                        required
                        value={enrollmentNumber}
                        onChange={(e) => {
                          setEnrollmentNumber(e.target.value.toUpperCase());
                          if (errors.enrollmentNumber) setErrors((prev) => ({ ...prev, enrollmentNumber: '' }));
                        }}
                        placeholder="e.g. ITM2023CS0501"
                        className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] font-mono uppercase transition-all ${
                          errors.enrollmentNumber ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                        }`}
                      />
                    </div>
                    {errors.enrollmentNumber && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.enrollmentNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Date of Birth & Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="reg-dob" className="block text-xs font-bold text-slate-700 mb-1">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-dob"
                        type="date"
                        required
                        value={dateOfBirth}
                        max="2012-12-31"
                        onChange={(e) => {
                          setDateOfBirth(e.target.value);
                          if (errors.dateOfBirth) setErrors((prev) => ({ ...prev, dateOfBirth: '' }));
                        }}
                        className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                          errors.dateOfBirth ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                        }`}
                      />
                    </div>
                    {errors.dateOfBirth && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.dateOfBirth}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="reg-gender" className="block text-xs font-bold text-slate-700 mb-1">
                      Gender <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="reg-gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-full py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <span>Continue to Academic Info</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: ACADEMIC DETAILS */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="border-b border-slate-100 pb-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#1E3A5F]" />
                    <span>Step 2: Academic Information</span>
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Specify your enrolled degree, branch, and current academic year.
                  </p>
                </div>

                {/* Course / Degree */}
                <div>
                  <label htmlFor="reg-course" className="block text-xs font-bold text-slate-700 mb-1">
                    Course / Degree <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="reg-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  >
                    <option value="B.Tech">Bachelor of Technology (B.Tech)</option>
                    <option value="B.E.">Bachelor of Engineering (B.E.)</option>
                    <option value="BCA">Bachelor of Computer Applications (BCA)</option>
                    <option value="B.Sc">Bachelor of Science (B.Sc)</option>
                    <option value="MCA">Master of Computer Applications (MCA)</option>
                    <option value="M.Tech">Master of Technology (M.Tech)</option>
                    <option value="B.Com">Bachelor of Commerce (B.Com)</option>
                    <option value="B.A.">Bachelor of Arts (B.A.)</option>
                  </select>
                </div>

                {/* Branch / Department */}
                <div>
                  <label htmlFor="reg-branch" className="block text-xs font-bold text-slate-700 mb-1">
                    Branch / Department <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="reg-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  >
                    <option value="Computer Science & Engineering">Computer Science &amp; Engineering (CSE)</option>
                    <option value="Information Technology">Information Technology (IT)</option>
                    <option value="Electronics & Communication">Electronics &amp; Communication (ECE)</option>
                    <option value="Electrical Engineering">Electrical Engineering (EE)</option>
                    <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
                    <option value="Civil Engineering">Civil Engineering (CE)</option>
                    <option value="Artificial Intelligence & Data Science">AI &amp; Data Science (AI/DS)</option>
                  </select>
                </div>

                {/* Year, Semester & Section */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="reg-year" className="block text-xs font-bold text-slate-700 mb-1">
                      Academic Year <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="reg-year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-semester" className="block text-xs font-bold text-slate-700 mb-1">
                      Semester <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="reg-semester"
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                    >
                      <option value="1st Semester">Semester 1</option>
                      <option value="2nd Semester">Semester 2</option>
                      <option value="3rd Semester">Semester 3</option>
                      <option value="4th Semester">Semester 4</option>
                      <option value="5th Semester">Semester 5</option>
                      <option value="6th Semester">Semester 6</option>
                      <option value="7th Semester">Semester 7</option>
                      <option value="8th Semester">Semester 8</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-section" className="block text-xs font-bold text-slate-700 mb-1">
                      Section
                    </label>
                    <input
                      id="reg-section"
                      type="text"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      placeholder="e.g. Section A"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="w-1/3 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer text-xs sm:text-sm"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-2/3 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <span>Continue to NCC/NSS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: NCC / NSS INFORMATION */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="border-b border-slate-100 pb-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-[#2E7D32]" />
                    <span>Step 3: Organization Affiliation</span>
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Select your primary wing or voluntary unit.
                  </p>
                </div>

                {/* Organization Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Organization <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {/* NCC */}
                    <button
                      type="button"
                      onClick={() => setOrganization('NCC')}
                      className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                        organization === 'NCC'
                          ? 'border-[#1E3A5F] bg-blue-50/80 ring-2 ring-[#1E3A5F] text-[#1E3A5F]'
                          : 'border-[#E5E7EB] hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-blue-900 text-white flex items-center justify-center mx-auto mb-1.5 font-black text-xs">
                        NCC
                      </div>
                      <span className="font-bold text-xs block">National Cadet Corps</span>
                    </button>

                    {/* NSS */}
                    <button
                      type="button"
                      onClick={() => setOrganization('NSS')}
                      className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                        organization === 'NSS'
                          ? 'border-[#2E7D32] bg-emerald-50/80 ring-2 ring-[#2E7D32] text-[#2E7D32]'
                          : 'border-[#E5E7EB] hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center mx-auto mb-1.5 font-black text-xs">
                        NSS
                      </div>
                      <span className="font-bold text-xs block">National Service Scheme</span>
                    </button>

                    {/* None */}
                    <button
                      type="button"
                      onClick={() => setOrganization('None')}
                      className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                        organization === 'None'
                          ? 'border-slate-800 bg-slate-100 ring-2 ring-slate-800 text-slate-900'
                          : 'border-[#E5E7EB] hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-slate-300 text-slate-700 flex items-center justify-center mx-auto mb-1.5 font-black text-xs">
                        —
                      </div>
                      <span className="font-bold text-xs block">None / Prospective</span>
                    </button>
                  </div>
                </div>

                {/* Membership ID (Optional) */}
                <div>
                  <label htmlFor="reg-membership-id" className="block text-xs font-bold text-slate-700 mb-1">
                    Membership ID / Cadet Reg No <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="reg-membership-id"
                    type="text"
                    value={membershipId}
                    onChange={(e) => setMembershipId(e.target.value)}
                    placeholder={
                      organization === 'NCC'
                        ? 'e.g. NCC-CADET-2026-081'
                        : organization === 'NSS'
                        ? 'e.g. NSS-VOL-2026-442'
                        : 'Optional membership ID'
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    Can be added or updated later by your Wing Officer.
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="w-1/3 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer text-xs sm:text-sm"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-2/3 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <span>Continue to Security</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: ACCOUNT DETAILS & SECURITY */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="border-b border-slate-100 pb-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#1E3A5F]" />
                    <span>Step 4: Account Security</span>
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Set a strong password for your CampusSeva student account.
                  </p>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="reg-password" className="block text-xs font-bold text-slate-700 mb-1">
                    Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                      }}
                      placeholder="Minimum 8 characters"
                      className={`w-full pl-9 pr-10 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                        errors.password ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex gap-1 h-1.5">
                        <div
                          className={`flex-1 rounded-full ${
                            strengthScore >= 1 ? 'bg-rose-500' : 'bg-slate-200'
                          }`}
                        />
                        <div
                          className={`flex-1 rounded-full ${
                            strengthScore >= 2 ? 'bg-amber-500' : 'bg-slate-200'
                          }`}
                        />
                        <div
                          className={`flex-1 rounded-full ${
                            strengthScore >= 4 ? 'bg-blue-500' : 'bg-slate-200'
                          }`}
                        />
                        <div
                          className={`flex-1 rounded-full ${
                            strengthScore >= 5 ? 'bg-emerald-500' : 'bg-slate-200'
                          }`}
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 block">
                        Must contain: uppercase, lowercase, number, special symbol.
                      </span>
                    </div>
                  )}

                  {errors.password && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="reg-confirm-password" className="block text-xs font-bold text-slate-700 mb-1">
                    Confirm Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                      }}
                      placeholder="Re-enter your password"
                      className={`w-full pl-9 pr-10 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                        errors.confirmPassword ? 'border-rose-400 bg-rose-50/30' : 'border-[#E5E7EB]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.confirmPassword}</span>
                    </p>
                  )}
                </div>

                {/* Terms Agreement */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      id="reg-agree-terms"
                      checked={agreeTerms}
                      onChange={(e) => {
                        setAgreeTerms(e.target.checked);
                        if (errors.agreeTerms) setErrors((prev) => ({ ...prev, agreeTerms: '' }));
                      }}
                      className="mt-0.5 w-4 h-4 text-[#1E3A5F] rounded border-[#E5E7EB] focus:ring-[#1E3A5F] cursor-pointer"
                    />
                    <span className="text-xs text-slate-600 leading-snug">
                      I agree to the{' '}
                      <span className="text-[#1E3A5F] font-bold hover:underline">
                        Terms of Service
                      </span>{' '}
                      and{' '}
                      <span className="text-[#1E3A5F] font-bold hover:underline">
                        Privacy Policy
                      </span>
                      .
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.agreeTerms}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={isSubmitting}
                    className="w-1/3 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer text-xs sm:text-sm disabled:opacity-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    id="btn-create-student-account"
                    disabled={isSubmitting}
                    className="w-2/3 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span>Creating Account...</span>
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Footer link */}
          <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
            Already registered?{' '}
            <button
              type="button"
              onClick={() => setCurrentView('login')}
              className="font-bold text-[#1E3A5F] hover:underline cursor-pointer"
            >
              Sign In to Your Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
