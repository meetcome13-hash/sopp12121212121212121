/* ===========================
   AL WATHBA - Admin Panel CSS
   =========================== */

@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Raleway:wght@400;600;700&display=swap');

:root {
  --gold: #C9A84C;
  --gold-light: #E8C96A;
  --gold-dark: #A07830;
  --black: #0A0A0A;
  --dark: #111111;
  --dark2: #1A1A1A;
  --dark3: #222222;
  --white: #FFFFFF;
  --gray: #888888;
  --success: #25D366;
  --danger: #E74C3C;
  --warning: #F39C12;
  --transition: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Cairo', sans-serif;
  background: var(--black);
  color: var(--white);
  direction: rtl;
  min-height: 100vh;
}

/* ===========================
   LOGIN SCREEN
   =========================== */
#login-screen {
  position: fixed;
  inset: 0;
  background: var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  background-image: 
    radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.07) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 70%, rgba(201,168,76,0.04) 0%, transparent 60%);
}

.login-box {
  background: var(--dark2);
  border: 1px solid rgba(201,168,76,0.3);
  padding: 50px 45px;
  width: 100%;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 30px 80px rgba(0,0,0,0.7), 0 0 50px rgba(201,168,76,0.05);
}

.login-logo {
  font-family: 'Raleway', sans-serif;
  font-size: 13px;
  letter-spacing: 4px;
  color: var(--gold);
  text-transform: uppercase;
  display: block;
  margin-bottom: 8px;
}

.login-logo-ar {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  display: block;
  margin-bottom: 30px;
}

.login-divider {
  width: 50px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 0 auto 30px;
}

.login-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 13px;
  color: var(--gray);
  margin-bottom: 35px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.input-group {
  position: relative;
}

.input-group input {
  width: 100%;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(201,168,76,0.25);
  color: var(--white);
  font-family: 'Cairo', sans-serif;
  font-size: 15px;
  padding: 14px 18px;
  outline: none;
  transition: var(--transition);
  text-align: center;
  letter-spacing: 3px;
}

.input-group input::placeholder {
  letter-spacing: 1px;
  color: rgba(255,255,255,0.3);
}

.input-group input:focus {
  border-color: var(--gold);
  background: rgba(201,168,76,0.05);
  box-shadow: 0 0 20px rgba(201,168,76,0.1);
}

.login-btn {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black);
  font-family: 'Cairo', sans-serif;
  font-size: 16px;
  font-weight: 700;
  padding: 14px;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  letter-spacing: 1px;
  margin-top: 5px;
}

.login-btn:hover {
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(201,168,76,0.3);
}

.login-error {
  color: var(--danger);
  font-size: 13px;
  display: none;
  padding: 10px;
  background: rgba(231,76,60,0.1);
  border: 1px solid rgba(231,76,60,0.3);
}

.login-error.show {
  display: block;
}

/* ===========================
   ADMIN PANEL
   =========================== */
#admin-panel {
  display: none;
  min-height: 100vh;
}

#admin-panel.visible {
  display: block;
}

/* ADMIN HEADER */
.admin-header {
  background: var(--dark2);
  border-bottom: 1px solid rgba(201,168,76,0.2);
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
}

.admin-brand {
  display: flex;
  flex-direction: column;
}

.admin-brand .en {
  font-family: 'Raleway', sans-serif;
  font-size: 13px;
  letter-spacing: 3px;
  color: var(--gold);
  text-transform: uppercase;
}

.admin-brand .ar {
  font-size: 11px;
  color: rgba(255,255,255,0.4);
}

.admin-header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.btn-sm {
  font-family: 'Cairo', sans-serif;
  font-size: 13px;
  font-weight: 600;
  padding: 8px 18px;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-gold {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black);
}

.btn-gold:hover {
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  border: 1px solid rgba(201,168,76,0.4);
  color: var(--gold);
}

.btn-outline:hover {
  background: rgba(201,168,76,0.1);
}

.btn-danger {
  background: transparent;
  border: 1px solid rgba(231,76,60,0.4);
  color: var(--danger);
}

.btn-danger:hover {
  background: rgba(231,76,60,0.1);
}

/* ADMIN LAYOUT */
.admin-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: calc(100vh - 65px);
}

/* SIDEBAR */
.admin-sidebar {
  background: var(--dark2);
  border-left: 1px solid rgba(255,255,255,0.05);
  padding: 25px 0;
  position: sticky;
  top: 65px;
  height: calc(100vh - 65px);
  overflow-y: auto;
}

.sidebar-section {
  margin-bottom: 10px;
}

.sidebar-label {
  font-size: 10px;
  letter-spacing: 3px;
  color: var(--gold);
  text-transform: uppercase;
  padding: 5px 20px 10px;
  display: block;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  color: rgba(255,255,255,0.6);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: var(--transition);
  cursor: pointer;
  border: none;
  background: none;
  width: 100%;
  text-align: right;
  font-family: 'Cairo', sans-serif;
}

.sidebar-link:hover,
.sidebar-link.active {
  color: var(--white);
  background: rgba(201,168,76,0.08);
  border-right: 3px solid var(--gold);
  padding-right: 17px;
}

.sidebar-link.active {
  color: var(--gold);
}

.sidebar-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}

/* ADMIN CONTENT */
.admin-content {
  padding: 30px;
  background: var(--black);
}

/* TABS */
.admin-tab {
  display: none;
}

.admin-tab.active {
  display: block;
}

/* SECTION TITLE */
.admin-section-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-section-title span {
  color: var(--gold);
}

.admin-section-subtitle {
  font-size: 13px;
  color: var(--gray);
  margin-bottom: 30px;
}

/* CARDS */
.admin-card {
  background: var(--dark2);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 28px;
  margin-bottom: 20px;
  transition: var(--transition);
}

.admin-card:hover {
  border-color: rgba(201,168,76,0.2);
}

.admin-card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(201,168,76,0.15);
  display: flex;
  align-items: center;
  gap: 8px;
}

/* FORM FIELDS */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group.full {
  grid-column: 1 / -1;
}

label {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255,255,255,0.7);
  letter-spacing: 0.5px;
}

input[type="text"],
input[type="email"],
input[type="tel"],
input[type="url"],
textarea,
select {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  color: var(--white);
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  padding: 11px 14px;
  outline: none;
  transition: var(--transition);
  width: 100%;
}

input:focus,
textarea:focus,
select:focus {
  border-color: var(--gold);
  background: rgba(201,168,76,0.04);
  box-shadow: 0 0 15px rgba(201,168,76,0.08);
}

textarea {
  resize: vertical;
  min-height: 90px;
  line-height: 1.7;
}

select option {
  background: var(--dark2);
}

/* SERVICE CARDS IN ADMIN */
.services-admin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.service-admin-card {
  background: var(--dark3);
  border: 1px solid rgba(255,255,255,0.06);
  overflow: hidden;
  transition: var(--transition);
}

.service-admin-card:hover {
  border-color: rgba(201,168,76,0.3);
}

.service-admin-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
  filter: brightness(0.8);
}

.service-admin-body {
  padding: 20px;
}

.service-admin-number {
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--gold);
  margin-bottom: 8px;
  display: block;
}

.service-admin-title-input {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
}

.service-admin-desc-input {
  min-height: 70px;
  font-size: 13px;
}

.service-admin-img-input {
  font-size: 12px;
  margin-top: 10px;
}

/* STATS ROW */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: var(--dark2);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 22px;
  text-align: center;
  transition: var(--transition);
}

.stat-card:hover {
  border-color: rgba(201,168,76,0.3);
  transform: translateY(-3px);
}

.stat-card-icon {
  font-size: 30px;
  margin-bottom: 10px;
}

.stat-card-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--gold);
  display: block;
}

.stat-card-label {
  font-size: 12px;
  color: var(--gray);
  margin-top: 4px;
}

/* SAVE BUTTON */
.save-section {
  display: flex;
  justify-content: flex-start;
  gap: 12px;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.06);
}

.btn-save {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black);
  font-family: 'Cairo', sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 12px 35px;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-save:hover {
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(201,168,76,0.3);
}

.btn-reset {
  background: transparent;
  border: 1px solid rgba(231,76,60,0.4);
  color: var(--danger);
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 12px 25px;
  cursor: pointer;
  transition: var(--transition);
}

.btn-reset:hover {
  background: rgba(231,76,60,0.08);
}

/* TOAST NOTIFICATION */
.toast {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(-100px);
  background: var(--dark2);
  border: 1px solid var(--gold);
  color: var(--white);
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  padding: 14px 30px;
  z-index: 9999;
  transition: transform 0.4s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.5);
  min-width: 280px;
  justify-content: center;
}

.toast.show {
  transform: translateX(-50%) translateY(0);
}

.toast.success {
  border-color: var(--success);
}

.toast.error {
  border-color: var(--danger);
}

/* PREVIEW LINK */
.preview-banner {
  background: rgba(201,168,76,0.08);
  border: 1px solid rgba(201,168,76,0.25);
  padding: 15px 20px;
  margin-bottom: 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  flex-wrap: wrap;
}

.preview-banner p {
  font-size: 14px;
  color: rgba(255,255,255,0.7);
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .admin-layout {
    grid-template-columns: 1fr;
  }
  
  .admin-sidebar {
    position: static;
    height: auto;
    display: flex;
    flex-wrap: wrap;
    padding: 10px;
    gap: 5px;
  }
  
  .sidebar-label { display: none; }
  
  .sidebar-link {
    padding: 8px 12px;
    font-size: 12px;
    border: 1px solid rgba(255,255,255,0.06);
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-row {
    grid-template-columns: 1fr 1fr;
  }
  
  .admin-content {
    padding: 20px;
  }
  
  .admin-header {
    padding: 12px 15px;
  }
}

@media (max-width: 480px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
  
  .login-box {
    padding: 35px 25px;
    margin: 20px;
  }
}

/* COLOR PICKER PREVIEW */
.color-preview {
  width: 30px;
  height: 30px;
  border: 1px solid rgba(255,255,255,0.2);
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
}

/* HELP TEXT */
.help-text {
  font-size: 12px;
  color: var(--gray);
  margin-top: 4px;
  line-height: 1.5;
}

/* BADGE */
.badge {
  display: inline-block;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  border-radius: 2px;
}

.badge-gold {
  background: rgba(201,168,76,0.15);
  color: var(--gold);
  border: 1px solid rgba(201,168,76,0.3);
}

.badge-green {
  background: rgba(37,211,102,0.1);
  color: var(--success);
  border: 1px solid rgba(37,211,102,0.3);
}
