/**
 * WalaPlus Auth - Bilingual Translation System (Arabic / English)
 * ================================================================
 * Include this script in every auth page AFTER lucide.
 * It injects a floating language toggle and swaps all
 * elements tagged with data-i18n / data-i18n-placeholder.
 *
 * Usage in HTML:
 *   <h1 data-i18n="welcome_back">Welcome Back</h1>
 *   <input data-i18n-placeholder="enter_email" placeholder="Enter your email">
 */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────
     TRANSLATION DICTIONARY
     ────────────────────────────────────────────── */
  var T = {
    // ── Shared / Reused ──
    email_address:       { en: 'Email Address',         ar: 'البريد الإلكتروني' },
    password:            { en: 'Password',               ar: 'كلمة المرور' },
    back_to_login:       { en: 'Back to Login',          ar: 'العودة لتسجيل الدخول' },
    back:                { en: 'Back',                    ar: 'رجوع' },
    verify:              { en: 'Verify',                  ar: 'تحقق' },
    continue_btn:        { en: 'Continue',                ar: 'متابعة' },
    enter_email:         { en: 'Enter your email',       ar: 'أدخل بريدك الإلكتروني' },
    enter_password:      { en: 'Enter your password',    ar: 'أدخل كلمة المرور' },
    valid_email_error:   { en: 'Please enter a valid email address', ar: 'يرجى إدخال بريد إلكتروني صحيح' },
    send_verification:   { en: 'Send Verification Code', ar: 'إرسال رمز التحقق' },
    check_your_email:    { en: 'Check Your Email',       ar: 'تحقق من بريدك الإلكتروني' },
    sent_6digit:         { en: "We've sent a 6-digit verification code to your email", ar: 'أرسلنا رمز تحقق مكون من 6 أرقام إلى بريدك' },
    code_sent_to:        { en: 'Code sent to',           ar: 'تم الإرسال إلى' },
    didnt_receive:       { en: "Didn't receive a code?", ar: 'لم تستلم الرمز؟' },
    resend_code:         { en: 'Resend code',            ar: 'إعادة إرسال الرمز' },
    new_password:        { en: 'New Password',           ar: 'كلمة المرور الجديدة' },
    enter_new_password:  { en: 'Enter new password',     ar: 'أدخل كلمة المرور الجديدة' },
    confirm_password:    { en: 'Confirm Password',       ar: 'تأكيد كلمة المرور' },
    confirm_new_pw:      { en: 'Confirm new password',   ar: 'أكد كلمة المرور الجديدة' },
    passwords_no_match:  { en: 'Passwords do not match', ar: 'كلمات المرور غير متطابقة' },
    pw_strength:         { en: 'Password strength',      ar: 'قوة كلمة المرور' },
    pw_weak:             { en: 'Weak password',          ar: 'كلمة مرور ضعيفة' },
    pw_medium:           { en: 'Medium password',        ar: 'كلمة مرور متوسطة' },
    pw_strong:           { en: 'Strong password',        ar: 'كلمة مرور قوية' },
    pw_must_contain:     { en: 'Password must contain:', ar: 'يجب أن تحتوي كلمة المرور على:' },
    pw_8_chars:          { en: 'At least 8 characters',  ar: '8 أحرف على الأقل' },
    pw_uppercase:        { en: 'At least one uppercase letter', ar: 'حرف كبير واحد على الأقل' },
    pw_lowercase:        { en: 'At least one lowercase letter', ar: 'حرف صغير واحد على الأقل' },
    pw_number:           { en: 'At least one number',    ar: 'رقم واحد على الأقل' },
    pw_special:          { en: 'At least one special character (e.g. @, #, $, !, %, &, *)', ar: 'حرف خاص واحد على الأقل (مثل @، #، $، !، %، &، *)' },
    go_to_login:         { en: 'Go to Login',            ar: 'الذهاب لتسجيل الدخول' },
    contact_admin:       { en: 'Contact Admin',          ar: 'تواصل مع المسؤول' },
    contact_support:     { en: 'Contact Support',        ar: 'تواصل مع الدعم' },
    security_notice:     { en: 'Security Notice',        ar: 'إشعار أمني' },
    seconds:             { en: 'seconds...',             ar: 'ثوانٍ...' },
    authenticator_app:   { en: 'Authenticator App',      ar: 'تطبيق المصادقة' },
    sms_code:            { en: 'SMS Code',               ar: 'رمز SMS' },
    use_google_auth:     { en: 'Use Google Authenticator or similar app', ar: 'استخدم Google Authenticator أو تطبيق مشابه' },
    receive_sms:         { en: 'Receive a code via text message', ar: 'استلم رمزاً عبر رسالة نصية' },
    mobile_number:       { en: 'Mobile Number',          ar: 'رقم الجوال' },
    qr_code:             { en: 'QR Code',                ar: 'رمز QR' },
    scan_qr:             { en: 'Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.), then enter the 6-digit code below.', ar: 'امسح رمز QR بتطبيق المصادقة (Google Authenticator أو Authy وغيرها)، ثم أدخل الرمز المكون من 6 أرقام أدناه.' },
    enter_verif_code:    { en: 'Enter verification code', ar: 'أدخل رمز التحقق' },
    verify_complete:     { en: 'Verify & Complete',      ar: 'تحقق وأكمل' },

    // ── Stepper labels ──
    step_email:          { en: 'Email',     ar: 'البريد' },
    step_verify:         { en: 'Verify',    ar: 'تحقق' },
    step_password:       { en: 'Password',  ar: 'كلمة المرور' },
    step_security:       { en: 'Security',  ar: 'الأمان' },
    step_welcome:        { en: 'Welcome',   ar: 'مرحباً' },
    step_details:        { en: 'Details',   ar: 'التفاصيل' },

    // ── login.html ──
    welcome_back:        { en: 'Welcome Back',           ar: 'مرحباً بعودتك' },
    sign_in_subtitle:    { en: 'Sign in to your account to continue', ar: 'سجّل الدخول إلى حسابك للمتابعة' },
    enter_password:      { en: 'Enter your password',    ar: 'أدخل كلمة المرور' },
    forgot_password:     { en: 'Forgot Password?',       ar: 'نسيت كلمة المرور؟' },
    sign_in:             { en: 'Sign In',                ar: 'تسجيل الدخول' },
    dont_have_account:   { en: "Don't have an account?", ar: 'ليس لديك حساب؟' },

    // ── two-factor.html ──
    back_to_sign_in:     { en: 'Back to Sign In',       ar: 'العودة لتسجيل الدخول' },
    two_factor_auth:     { en: 'Two-Factor Authentication', ar: 'المصادقة الثنائية' },
    sent_code_mobile:    { en: "We've sent a verification code to your mobile number", ar: 'أرسلنا رمز التحقق إلى رقم هاتفك' },
    code_sent_to_colon:  { en: 'Code sent to:',         ar: 'تم الإرسال إلى:' },
    open_auth_app:       { en: 'Open your authenticator app and enter the 6-digit verification code', ar: 'افتح تطبيق المصادقة وأدخل رمز التحقق المكون من 6 أرقام' },
    using_colon:         { en: 'Using:',                 ar: 'باستخدام:' },
    trust_device:        { en: 'Trust this device for 30 days', ar: 'الوثوق بهذا الجهاز لمدة 30 يوماً' },
    verify_sign_in:      { en: 'Verify & Sign In',      ar: 'تحقق وسجّل الدخول' },
    cant_access_mobile:  { en: "Can't access your mobile number?", ar: 'لا تستطيع الوصول لرقم هاتفك؟' },
    reset_your_2fa:      { en: 'Reset your 2FA',        ar: 'إعادة تعيين المصادقة الثنائية' },
    lost_auth_app:       { en: 'Lost access to your authenticator app?', ar: 'فقدت الوصول لتطبيق المصادقة؟' },

    // ── session-expired.html ──
    session_expired:     { en: 'Session Expired',        ar: 'انتهت الجلسة' },
    session_timed_out:   { en: 'Your session has timed out due to inactivity. Please sign in again to continue.', ar: 'انتهت جلستك بسبب عدم النشاط. يرجى تسجيل الدخول مرة أخرى للمتابعة.' },
    last_activity:       { en: 'Last Activity',          ar: 'آخر نشاط' },
    minutes_ago_30:      { en: '30 minutes ago',         ar: 'منذ 30 دقيقة' },
    session_duration:    { en: 'Session Duration',       ar: 'مدة الجلسة' },
    hours_2_15:          { en: '2 hours 15 minutes',     ar: 'ساعتان و15 دقيقة' },
    ip_address:          { en: 'IP Address',             ar: 'عنوان IP' },
    sign_in_again:       { en: 'Sign In Again',          ar: 'تسجيل الدخول مرة أخرى' },
    security_notice_txt: { en: 'For your protection, sessions automatically expire after 30 minutes of inactivity. Any unsaved changes may have been lost.', ar: 'لحمايتك، تنتهي الجلسات تلقائياً بعد 30 دقيقة من عدم النشاط. قد تكون التغييرات غير المحفوظة قد فُقدت.' },
    keep_logged_out:     { en: 'Keep getting logged out?', ar: 'هل تتكرر عملية تسجيل الخروج؟' },

    // ── contact-admin.html ──
    need_account_sub:    { en: 'Need an account? Fill out the form below and our admin team will get back to you within 24 hours.', ar: 'هل تحتاج حساباً؟ أكمل النموذج أدناه وسيتواصل فريق الإدارة معك خلال 24 ساعة.' },
    first_name:          { en: 'First Name',             ar: 'الاسم الأول' },
    your_first_name:     { en: 'Your first name',        ar: 'اسمك الأول' },
    last_name:           { en: 'Last Name',              ar: 'اسم العائلة' },
    your_last_name:      { en: 'Your last name',         ar: 'اسم عائلتك' },
    email_placeholder:   { en: 'your.email@company.com', ar: 'بريدك@الشركة.com' },
    company_name:        { en: 'Company Name',           ar: 'اسم الشركة' },
    your_company_name:   { en: 'Your company name',      ar: 'اسم شركتك' },
    request_type:        { en: 'Request Type',           ar: 'نوع الطلب' },
    select_request:      { en: 'Select a request type...', ar: 'اختر نوع الطلب...' },
    new_account:         { en: 'Request New Account',    ar: 'طلب حساب جديد' },
    access_issues:       { en: 'Access Issues',          ar: 'مشاكل الوصول' },
    account_recovery:    { en: 'Account Recovery',       ar: 'استرداد الحساب' },
    general_inquiry:     { en: 'General Inquiry',        ar: 'استفسار عام' },
    message:             { en: 'Message',                ar: 'الرسالة' },
    describe_request:    { en: 'Please describe your request in detail...', ar: 'يرجى وصف طلبك بالتفصيل...' },
    send_request:        { en: 'Send Request',           ar: 'إرسال الطلب' },
    other_ways_reach:    { en: 'Other ways to reach us', ar: 'طرق أخرى للتواصل معنا' },
    request_submitted:   { en: 'Request Submitted!',     ar: 'تم إرسال الطلب!' },
    thank_you_contact:   { en: 'Thank you for contacting us. Our admin team will review your request and get back to you within 24 hours.', ar: 'شكراً لتواصلك معنا. سيقوم فريق الإدارة بمراجعة طلبك والرد عليك خلال 24 ساعة.' },

    // ── forgot-password.html ──
    forgot_pw_title:     { en: 'Forgot Password?',      ar: 'نسيت كلمة المرور؟' },
    forgot_pw_sub:       { en: "No worries! Enter your email address and we'll send you a verification code.", ar: 'لا تقلق! أدخل بريدك الإلكتروني وسنرسل لك رمز التحقق.' },
    create_new_pw:       { en: 'Create New Password',    ar: 'إنشاء كلمة مرور جديدة' },
    choose_strong_pw:    { en: 'Choose a strong password to secure your account', ar: 'اختر كلمة مرور قوية لتأمين حسابك' },
    reset_password:      { en: 'Reset Password',         ar: 'إعادة تعيين كلمة المرور' },
    pw_reset_complete:   { en: 'Password Reset Complete!', ar: 'تم إعادة تعيين كلمة المرور!' },
    pw_updated_success:  { en: 'Your password has been updated successfully. Please sign in with your new password.', ar: 'تم تحديث كلمة المرور بنجاح. يرجى تسجيل الدخول بكلمة المرور الجديدة.' },
    redirecting_login:   { en: 'Redirecting to login in', ar: 'إعادة التوجيه لتسجيل الدخول خلال' },

    // ── reset-2fa.html ──
    reset_2fa_title:     { en: 'Reset Two-Factor Authentication', ar: 'إعادة تعيين المصادقة الثنائية' },
    reset_2fa_sub:       { en: 'Lost access to your 2FA method? Enter your email to verify your identity and set up a new one.', ar: 'فقدت الوصول لطريقة المصادقة الثنائية؟ أدخل بريدك الإلكتروني للتحقق من هويتك وإعداد طريقة جديدة.' },
    setup_new_2fa:       { en: 'Set Up New 2FA Method',  ar: 'إعداد طريقة مصادقة ثنائية جديدة' },
    choose_new_2fa:      { en: 'Choose a new two-factor authentication method for your account', ar: 'اختر طريقة مصادقة ثنائية جديدة لحسابك' },
    twofa_reset_done:    { en: '2FA Reset Complete!',    ar: 'تم إعادة تعيين المصادقة الثنائية!' },
    twofa_updated:       { en: 'Your two-factor authentication has been updated successfully. Please sign in with your existing password and new 2FA method.', ar: 'تم تحديث المصادقة الثنائية بنجاح. يرجى تسجيل الدخول بكلمة المرور الحالية وطريقة المصادقة الجديدة.' },

    // ── setup-account.html ──
    welcome_walaplus:    { en: 'Welcome to WalaPlus Admin Panel', ar: 'مرحباً بك في لوحة تحكم WalaPlus' },
    invited_setup:       { en: "You've been invited to set up your account. Let's get you started in just a few steps.", ar: 'لقد تمت دعوتك لإعداد حسابك. لنبدأ في بضع خطوات بسيطة.' },
    invited_email:       { en: 'Invited email',          ar: 'البريد الإلكتروني المدعو' },
    get_started:         { en: 'Get Started',            ar: 'ابدأ الآن' },
    your_details:        { en: 'Your Details',           ar: 'بياناتك' },
    tell_about:          { en: 'Tell us a bit about yourself', ar: 'أخبرنا قليلاً عن نفسك' },
    enter_first_name:    { en: 'Enter your first name',  ar: 'أدخل اسمك الأول' },
    first_name_req:      { en: 'First name is required', ar: 'الاسم الأول مطلوب' },
    enter_last_name:     { en: 'Enter your last name',   ar: 'أدخل اسم عائلتك' },
    last_name_req:       { en: 'Last name is required',  ar: 'اسم العائلة مطلوب' },
    create_password:     { en: 'Create Password',        ar: 'إنشاء كلمة المرور' },
    two_fa_title:        { en: 'Two-Factor Authentication', ar: 'المصادقة الثنائية' },
    add_extra_security:  { en: 'Add an extra layer of security to your account', ar: 'أضف طبقة أمان إضافية لحسابك' },
    setup_complete:      { en: 'Account Setup Complete!', ar: 'تم إعداد الحساب!' },
    account_ready:       { en: "Your account is ready. You're all set to start using WalaPlus.", ar: 'حسابك جاهز. أنت مستعد لبدء استخدام WalaPlus.' },
    go_to_dashboard:     { en: 'Go to Dashboard',        ar: 'الذهاب للوحة التحكم' },
    redirecting_auto:    { en: 'Redirecting automatically in', ar: 'إعادة التوجيه تلقائياً خلال' },

    // Setup-account error states
    inv_expired_title:   { en: 'Invitation Link Expired', ar: 'انتهت صلاحية رابط الدعوة' },
    inv_expired_text:    { en: 'This invitation link has expired. For security purposes, invitation links are only valid for a limited time.', ar: 'انتهت صلاحية رابط الدعوة. لأسباب أمنية، تكون روابط الدعوة صالحة لفترة محدودة فقط.' },
    invited_email_lbl:   { en: 'Invited Email',          ar: 'البريد الإلكتروني المدعو' },
    invitation_sent:     { en: 'Invitation Sent',        ar: 'تاريخ إرسال الدعوة' },
    expired_on:          { en: 'Expired On',             ar: 'انتهت في' },
    request_new_inv:     { en: 'Request New Invitation', ar: 'طلب دعوة جديدة' },
    what_to_do:          { en: 'What to do next',        ar: 'ماذا تفعل بعد ذلك' },
    contact_for_inv:     { en: 'Contact your administrator to receive a new invitation link. Invitation links are typically valid for 30 days after being sent.', ar: 'تواصل مع المسؤول لاستلام رابط دعوة جديد. عادةً ما تكون روابط الدعوة صالحة لمدة 30 يوماً بعد إرسالها.' },
    inv_used_title:      { en: 'Invitation Already Used', ar: 'تم استخدام الدعوة مسبقاً' },
    inv_used_text:       { en: 'This invitation link has already been used to set up an account. If this was you, please sign in with your credentials.', ar: 'تم استخدام رابط الدعوة هذا لإعداد حساب. إذا كنت أنت، يرجى تسجيل الدخول ببيانات اعتمادك.' },
    account_created:     { en: 'Account Created',        ar: 'تاريخ إنشاء الحساب' },
    not_you:             { en: 'Not you?',               ar: 'ليس أنت؟' },
    not_you_text:        { en: "If you didn't set up this account, please contact your administrator immediately. Each invitation link can only be used once for security.", ar: 'إذا لم تقم بإعداد هذا الحساب، يرجى التواصل مع المسؤول فوراً. كل رابط دعوة يمكن استخدامه مرة واحدة فقط للأمان.' },
    inv_invalid_title:   { en: 'Invalid Invitation Link', ar: 'رابط دعوة غير صالح' },
    inv_invalid_text:    { en: 'This invitation link is not valid. It may have been modified, is incomplete, or was never issued.', ar: 'رابط الدعوة هذا غير صالح. ربما تم تعديله أو أنه غير مكتمل أو لم يتم إصداره.' },
    inv_security_note:   { en: 'WalaPlus Admin Panel is invitation-only. Please ensure you are using the exact link provided in your invitation email. Do not modify the URL.', ar: 'لوحة تحكم WalaPlus تعمل بنظام الدعوات فقط. يرجى التأكد من استخدام الرابط الدقيق المقدم في بريد الدعوة. لا تقم بتعديل الرابط.' },
    need_help:           { en: 'Need help? Email us at',  ar: 'هل تحتاج مساعدة؟ راسلنا على' },
    choose_strong_acc:   { en: 'Choose a strong password to secure your account', ar: 'اختر كلمة مرور قوية لتأمين حسابك' },
  };

  /* ──────────────────────────────────────────────
     CORE FUNCTIONS
     ────────────────────────────────────────────── */

  /** Get current language (default: ar) */
  function getLang() {
    return localStorage.getItem('language') || 'ar';
  }

  /** Apply all translations to the page */
  function applyTranslations(lang) {
    // 1. Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (T[key] && T[key][lang] !== undefined) {
        el.textContent = T[key][lang];
      }
    });
    // 2. Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (T[key] && T[key][lang] !== undefined) {
        el.placeholder = T[key][lang];
      }
    });
    // 3. Update toggle label
    var label = document.getElementById('authLangLabel');
    if (label) {
      label.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }
  }

  /** Set document language & direction */
  function setDocLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('language', lang);
  }

  /** Full language switch */
  function switchLanguage() {
    var current = getLang();
    var next = current === 'ar' ? 'en' : 'ar';
    setDocLang(next);
    applyTranslations(next);
    // Re-render Lucide icons (direction may change icon placement)
    if (window.lucide) lucide.createIcons();
  }

  /* ──────────────────────────────────────────────
     INJECT LANGUAGE TOGGLE BUTTON
     ────────────────────────────────────────────── */
  function injectToggle() {
    // Don't inject if already present
    if (document.getElementById('authLangToggle')) return;

    var btn = document.createElement('button');
    btn.id = 'authLangToggle';
    btn.setAttribute('type', 'button');
    btn.setAttribute('title', 'Switch Language');
    btn.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>' +
        '<path d="M2 12h20"/>' +
      '</svg>' +
      '<span id="authLangLabel">' + (getLang() === 'ar' ? 'EN' : 'عربي') + '</span>';

    // Styles
    btn.style.cssText =
      'position:fixed;top:1.25rem;left:1.25rem;z-index:1000;' +
      'display:flex;align-items:center;gap:0.5rem;' +
      'padding:0.5rem 1rem;' +
      'background:var(--color-white);color:var(--color-gray-700);' +
      'border:1px solid var(--color-gray-200);border-radius:var(--radius-lg);' +
      'box-shadow:var(--shadow-md);' +
      'font-size:0.875rem;font-weight:600;font-family:inherit;' +
      'cursor:pointer;transition:all 0.2s ease;';

    btn.addEventListener('mouseenter', function () {
      btn.style.borderColor = 'var(--color-gray-300)';
      btn.style.boxShadow = 'var(--shadow-lg)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.borderColor = 'var(--color-gray-200)';
      btn.style.boxShadow = 'var(--shadow-md)';
    });

    btn.addEventListener('click', switchLanguage);
    document.body.appendChild(btn);
  }

  /* ──────────────────────────────────────────────
     INITIALISE ON LOAD
     ────────────────────────────────────────────── */
  function init() {
    var lang = getLang();
    setDocLang(lang);
    injectToggle();
    applyTranslations(lang);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for programmatic use (e.g. after dynamic content changes)
  window.AuthI18n = {
    apply: function () { applyTranslations(getLang()); },
    switchLanguage: switchLanguage,
    t: function (key) { var lang = getLang(); return (T[key] && T[key][lang]) || key; }
  };

})();
