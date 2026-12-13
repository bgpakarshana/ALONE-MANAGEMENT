/* Alone Management Pro — main application (Vue app, SecurityCore, IndexedDB receipts).
   Extracted from index.html so the CSP can drop script-src 'unsafe-inline'. */
// ============================================================
// TRANSLATIONS
// ============================================================
const PDF_AR = {
    "Both": "الاثنان",
    "Category & wallet breakdown": "تفصيل الفئات والمحافظ",
    "Category donut, daily/monthly flow, weekday & time-of-day": "مخطط الفئات، التدفق اليومي/الشهري، أيام الأسبوع وأوقات اليوم",
    "Charts & patterns": "الرسوم البيانية والأنماط",
    "Custom range…": "نطاق مخصص…",
    "Download PDF": "تنزيل PDF",
    "Enable PIN": "تفعيل PIN",
    "Enter your current PIN to turn it off": "أدخل PIN الحالي لإيقافه",
    "Every entry with date, time, category, wallet & note — grouped by day": "كل قيد مع التاريخ والوقت والفئة والمحفظة والملاحظة — مجمّعة حسب اليوم",
    "Expense": "مصروف",
    "Export PDF Report": "تصدير تقرير PDF",
    "From": "من",
    "Full transaction list": "قائمة المعاملات الكاملة",
    "Generating…": "جارٍ الإنشاء…",
    "Include wallet transfers": "تضمين التحويلات بين المحافظ",
    "Income": "دخل",
    "Newest first": "الأحدث أولاً",
    "Off = only real income & spending": "إيقاف = الدخل والإنفاق الفعلي فقط",
    "Off — app opens without a PIN": "متوقف — يفتح التطبيق بدون PIN",
    "Oldest first": "الأقدم أولاً",
    "Order": "الترتيب",
    "PIN enabled ✓ — it will be asked next time you open the app.": "تم تفعيل PIN ✓ — سيُطلب في المرة القادمة التي تفتح فيها التطبيق.",
    "PIN removed — the app will open without a PIN.": "تمت إزالة PIN — سيفتح التطبيق بدون PIN.",
    "Period": "الفترة",
    "Pick a start or end date": "اختر تاريخ البداية أو النهاية",
    "Remove PIN": "إزالة PIN",
    "Set a 6-digit PIN": "عيّن PIN من 6 أرقام",
    "Set a PIN first to use biometric unlock.": "عيّن PIN أولاً لاستخدام الفتح بالبصمة.",
    "This Year": "هذه السنة",
    "To": "إلى",
    "Totals and share per category and wallet": "الإجماليات والنسبة لكل فئة ومحفظة",
    "Wallet": "المحفظة",
    "What to include": "ما الذي تريد تضمينه",
    "Delete this subscription?": "حذف هذا الاشتراك؟",
    "Delete this wallet? Transactions will remain.": "حذف هذه المحفظة؟ ستبقى المعاملات."
};

const TRANSLATIONS = {
    en: {
        nav_dashboard: "Dashboard", nav_wallet: "Transactions", nav_loans: "Debt & EMI Tracker",
        nav_trips: "Trips", nav_savings: "Savings", nav_reports: "Analytics",
        nav_settings: "Settings", nav_lock: "Lock App", nav_converter: "Converter", nav_investments: "Investments",
        welcome: "Welcome Back", subtitle: "Secure Personal Finance",
        wrong_pin: "❌ Wrong PIN! Try again.",
        dash_desc: "Overview of your financial health.",
        btn_new_trans: "New Transaction", total_balance: "Total Balance",
        cash_hand: "Cash In Hand", income: "Income", expenses: "Expenses",
        accumulated: "Total Accumulated", recent_activity: "Recent Activity",
        view_all: "View All", no_tx: "No transactions yet.",
        wallet_title: "Transaction History", add_new: "Add New",
        search_placeholder: "Search by note or category...",
        start_date: "Start Date", end_date: "End Date",
        no_results: "No transactions found in this range.",
        loans_title: "Debt & EMI Tracker", loans_desc: "Log your existing debts and repayment progress (tracking only).",
        add_loan: "Add Debt / EMI", total_debt: "Total Outstanding Debt",
        monthly_liability: "Monthly EMIs", no_loans: "You are debt-free! 🎉",
        installment: "Monthly EMI", remaining: "Remaining",
        paid_months: "Logged", pay_installment: "Log Repayment",
        loan_paid: "Debt Marked Paid! 🎉",
        trips_title: "Trip Planner", trips_desc: "Manage trip budgets separately.",
        create_trip: "Create Trip", no_trips: "No trips yet. Plan your next adventure!",
        budget: "Budget", spent: "Spent", left: "Left", add_record: "Add Record",
        savings_title: "Savings Goals", savings_desc: "Save for your dreams.",
        new_goal: "New Goal", no_savings: "No savings goals yet.",
        saved: "Saved", add_contribution: "Add Contribution",
        spending_by_cat: "Spending by Category", income_vs_exp: "Income vs Expense",
        monthly_trend: "Monthly Trend (6 Months)", net_savings: "Net",
        this_month: "This Month", last_month: "Last Month", last_7: "Last 7 Days",
        last_3m: "Last 3 Months", all_time: "All Time", export_pdf: "Export PDF",
        language: "Language", curr_symbol: "Currency", appearance: "Appearance",
        light_mode: "Light Mode", light_mode_desc: "Switch to light theme",
        budget_limit: "Monthly Budget Limit", app_security: "Security",
        enable_pin: "Enable PIN Protection", pin_desc: "Require PIN on startup",
        bio_login: "Biometric Unlock", bio_desc: "Fingerprint / Face ID",
        change_pin: "Change PIN", update_pin: "Update PIN",
        data_mgt: "Data Management", export_csv: "Export CSV",
        backup_json: "Backup JSON", reset_data: "Reset All Data",
        restore_backup: "Restore Backup (JSON File)", import_btn: "Import",
        save_btn_short: "Save",
        current_pin_ph: "Current PIN", new_pin_ph: "New PIN (6+ digits)", confirm_pin_ph: "Confirm PIN",
        note_ph: "Short description...", trip_name_ph: "e.g. Trip to Ella",
        goal_name_ph: "e.g. New Laptop", loan_name_ph: "e.g. Bank EMI / Card Balance",
        add_transaction: "Add Transaction", edit_transaction: "Edit Transaction",
        expense: "Expense", date: "Date", time: "Time", amount: "Amount",
        category: "Category", note: "Note", link_goal: "Link to Trip / Goal",
        recurring: "Repeat Monthly (Recurring)", save_btn: "Save Transaction",
        update_btn: "Update Transaction", personal_wallet: "-- Personal Wallet --",
        trip_prefix: "Trip:", sav_prefix: "Goal:",
        trip_name: "Trip Name", budget_alloc: "Budget Allocation", start_planning: "Start Planning",
        goal_name: "Goal Name", target_amount: "Target Amount", create_goal: "Create Goal",
        loan_name_lbl: "Name / Institution", loan_type: "Category", principal: "Principal Amount",
        interest_rate: "Interest Rate (% /Year)", duration: "Duration (Months)",
        est_installment: "Estimated Monthly EMI:",
        total_payback: "Total Repayment:", calc_preview: "Calculate Preview", add_loan_btn: "Save Debt Record",
        personal_loan: "Personal EMI / Debt", credit_card: "Credit Card Balance",
        vehicle_loan: "Vehicle EMI", mortgage: "Home Mortgage EMI",
        tx_saved: "Transaction Saved!", tx_updated: "Transaction Updated!",
        tx_deleted: "Transaction Deleted.", trip_created: "Trip plan created!",
        goal_created: "Savings goal created!", loan_added: "Debt record added!",
        installment_paid: "Repayment logged!",
        loan_deleted: "Debt record deleted.", trip_deleted: "Trip deleted.",
        goal_deleted: "Goal deleted.", pin_updated: "PIN Updated Securely!",
        pin_incorrect: "Current PIN is incorrect!",
        pin_invalid: "Invalid or mismatching PINs.",
        bio_enabled: "Biometric Login Enabled! 🎉",
        bio_disabled: "Biometric Login Disabled.",
        pin_security_on: "PIN Security Enabled.", pin_security_off: "PIN Security Disabled.", pin_cannot_disable: "PIN protects your encrypted data and cannot be turned off.",
        budget_saved: "Budget limit saved!",
        generating_pdf: "Generating PDF...", pdf_success: "PDF Downloaded!",
        confirm_pay: "Log repayment of {{amount}} for {{name}}?",
        confirm_del_loan: "Delete this debt record?",
        confirm_del_trip: "Delete trip? Records will remain.",
        confirm_del_save: "Delete goal? Records will remain.",
        confirm_del_tx: "Delete this transaction?",
        confirm_reset: "WARNING: This will delete ALL your data! Backup first.",
        restored_success: "Data Restored! App will reload.", invalid_file: "Invalid backup file.",
        new_category: "Enter new category name:", pct_done: "% Done",
        // New V5 keys
        my_wallets: "My Wallets", wallets_desc: "Track balances across all accounts.",
        transfer: "Transfer", transfer_funds: "Transfer Funds",
        from_wallet: "From Account", to_wallet: "To Account",
        select_wallet: "Select account", confirm_transfer: "Confirm Transfer",
        transfer_note_ph: "e.g. Moving funds to bank...",
        transfer_saved: "Transfer recorded!", all_wallets: "Across All Wallets",
        wallet_label: "Wallet / Account", no_wallet: "-- Any / Unassigned --",
        manage: "Manage",
        cat_budgets: "Category Budgets", cat_budgets_desc: "Set monthly spending limits per category.",
        cat_budget_progress: "Category Budget Progress (This Month)",
        no_cat_budgets: "No category budgets set. Configure them in Settings.",
        receipt_image: "Receipt / Proof", receipt_upload: "Attach Image",
        receipt_change: "Change Image", recurring_added: "{{count}} recurring transaction(s) added.",
        add_wallet: "Add Wallet", edit_wallet: "Edit Wallet", wallet_name: "Wallet Name",
        wallet_type: "Type", wallet_color: "Color", wallet_icon: "Icon",
        edit_trip: "Edit Trip", edit_goal: "Edit Goal",
        wallet_updated: "Wallet updated!", wallet_added: "Wallet added!",
        edit_loan_title: "Edit Debt / EMI Record",
        // Lent Money / IOU Tracker keys
        due_opt_title: "Set a due date", due_opt_desc: "Note the date the money should be returned", interest_opt_title: "Track agreed interest", interest_opt_desc: "Calculate simple/accrued interest for your personal records", interest_rate: "Interest rate (%)", per_month: "Per month", per_year: "Per year", one_time: "One-time", interest_label: "Interest", total_due: "Total to receive", int_ongoing: "Interest keeps adding daily until fully settled", due_on: "Due", due_today: "Due today", due_in_days: "{{n}} days left", overdue_days: "{{n}} days overdue", select_date: "Select date", select_time: "Select time", set_btn: "Set", cancel_btn: "Cancel", clear_btn: "Clear", today_btn: "Today", now_btn: "Now",
        lent_money_title: "Owed to Me (IOU Tracker)", lent_money_desc: "Keep personal notes of money friends owe you.",
        add_lent: "Add IOU Record", no_lent: "No IOU records yet. Use the button above to add.",
        lent_to: "Person / Name", lent_amount: "Amount Owed", lent_note: "Note / Reason", lent_date: "Date Recorded",
        lent_to_ph: "e.g. John", lent_note_ph: "e.g. Lunch, Shared bill...",
        mark_paid: "Mark as Settled", lent_paid: "Settled ✓",
        lent_added: "IOU record saved!", lent_deleted: "Entry removed.", lent_marked_paid: "Marked as settled!",
        confirm_mark_paid: "Mark this as settled?", confirm_del_lent: "Delete this IOU record?",
        total_lent: "Total Owed to You",
        last_paid: "Last logged", last_received: "Last received", payment_history: "Repayment history",
        record_payment: "Log Receipt", save_payment: "Save Record", pay_amount: "Amount",
        pay_date: "Date", pay_time: "Time", pay_full: "Log full balance", original_amount: "Original",
        received: "Received", still_owed: "Still owed", paid_pct: "Settled", left_pct: "Left",
        total_given: "Total Owed", total_received: "Total Received", lent_on: "Recorded on",
        edit_lent: "Edit IOU Record", payment_saved: "Record saved!", payment_deleted: "Record removed.",
        confirm_del_payment: "Delete this payment record?", pay_too_much: "Amount is more than the remaining balance.",
        // Report wallet filter keys
        report_wallet_filter: "Filter by Wallet", all_wallets_filter: "All Wallets",
        // Subscriptions
        nav_subscriptions: "Subscriptions", sub_title: "Subscriptions & Bills",
        sub_desc: "Track recurring services & due dates.", add_sub: "Add Subscription",
        no_subs: "No subscriptions yet.", sub_monthly_total: "Monthly Cost",
        sub_due: "Due", sub_due_today: "Due Today!", sub_due_days: "Due in {d} days",
        sub_paused: "Paused", sub_mark_paid: "Mark Paid", sub_pause: "Pause",
        sub_resume: "Resume", sub_billing_cycle: "Billing Cycle",
        sub_due_day: "Due Day", sub_category: "Category",
        sub_color: "Color", sub_icon: "Icon",
        sub_added: "Subscription added!", sub_updated: "Subscription updated!",
        sub_deleted: "Subscription removed.", sub_paused_msg: "Paused.",
        sub_resumed_msg: "Resumed.", sub_paid_msg: "Marked as paid!",
        sub_cycle_monthly: "Monthly", sub_cycle_yearly: "Yearly", sub_cycle_weekly: "Weekly",
        sub_upcoming: "Upcoming Payments", sub_all: "All Subscriptions",
        // Investments
        nav_investments: "Investments", nav_converter: "Converter",
        inv_portfolio: "Portfolio Tracker", inv_desc: "Log FDs, Stocks, Crypto & Gold for personal tracking only",
        inv_add: "Add Investment", inv_edit: "Edit Investment", inv_add_first: "Add First Investment",
        inv_name_lbl: "Investment Name", inv_type_lbl: "Type",
        inv_invested_lbl: "Principal / Invested Amount", inv_current_lbl: "Current Value",
        inv_date_lbl: "Start Date", inv_notes_lbl: "Notes (optional)",
        inv_total_invested: "Total Invested", inv_current_value: "Current Value", inv_gain_loss: "Total Gain / Loss",
        inv_empty: "No investments yet", inv_empty_desc: "Add your FDs, Stocks, Crypto or Gold to start tracking",
        inv_save: "Save Investment", inv_update: "Update Investment",
        inv_added: "Investment added! 🎉", inv_updated: "Investment updated! ✓",
        inv_deleted: "Investment deleted.", inv_confirm_del: "Delete this investment?",
        gold_details_lbl: "Gold Details", gold_carat_lbl: "Carat",
        gold_buy_price_lbl: "Buy Price/Gram (USD)", gold_weight_unit_lbl: "Weight Unit",
        gold_total_weight_lbl: "Total Weight",
        gold_sovereign_opt: "Sovereign / Pawn (8g)",
        gold_hint: "1 Sovereign (Pawn) = 8 grams · 22K used for jewelry typically",
        gold_sovereign_btn: "Pawn",
        roi_tracking_lbl: "Live ROI Tracking",
        qty_units_lbl: "Quantity (Units)", buy_price_unit_lbl: "Buy Price per Unit (USD)",
        fd_details_lbl: "Fixed Deposit Details", fd_interest_lbl: "Interest Rate (% p.a.)",
        fd_compound_lbl: "Compounding", fd_maturity_lbl: "Maturity Date",
        fd_monthly: "Monthly", fd_quarterly: "Quarterly", fd_semi_annual: "Semi-Annual", fd_annual: "Annual",
    },
    si: {
        nav_dashboard: "මුල් පිටුව", nav_wallet: "ගනුදෙනු", nav_loans: "ණය & ක්‍රෙඩිට්",
        nav_trips: "සංචාර", nav_savings: "ඉතිරිකිරීම්", nav_reports: "වාර්තා",
        nav_settings: "සැකසුම්", nav_lock: "ලොක් කරන්න",
        welcome: "නැවත පිළිගනිමු", subtitle: "ආරක්ෂිත මූල්‍ය කළමනාකරණය",
        wrong_pin: "❌ PIN වැරදියි! නැවත උත්සාහ කරන්න.",
        dash_desc: "ඔබගේ මූල්‍ය තත්ත්වය.",
        btn_new_trans: "නව ගනුදෙනුවක්", total_balance: "මුළු ශේෂය",
        cash_hand: "අතේ ඇති මුදල්", income: "ආදායම", expenses: "වියදම්",
        accumulated: "මුළු එකතුව", recent_activity: "මෑත ගනුදෙනු",
        view_all: "සියල්ල බලන්න", no_tx: "ගනුදෙනු නැත.",
        wallet_title: "ගනුදෙනු ඉතිහාසය", add_new: "අලුත් එකක්",
        search_placeholder: "සොයන්න...", start_date: "ආරම්භ", end_date: "අවසාන",
        no_results: "ගනුදෙනු නොමැත.", loans_title: "ණය", loans_desc: "ණය ලුහුබඳින්න.",
        add_loan: "ණයක් එකතු කරන්න", total_debt: "මුළු ණය", monthly_liability: "මාසික වාරිකය",
        no_loans: "ණය රහිතයි! 🎉", installment: "වාරිකය", remaining: "ඉතිරිව",
        paid_months: "ගෙවා ඇත", pay_installment: "වාරිකය ගෙවන්න", loan_paid: "ණය ගෙවා ඇත! 🎉",
        trips_title: "සංචාර සැලසුම්", trips_desc: "සංචාර බජට් කළමනාකරණය.",
        create_trip: "සංචාරයක් සාදන්න", no_trips: "සංචාර නොමැත.",
        budget: "බජට්", spent: "වැය", left: "ඉතිරි", add_record: "වාර්තාවක්",
        savings_title: "ඉතිරිකිරීම් ඉලක්ක", savings_desc: "සිහිනය සඳහා ඉතිරි කරන්න.",
        new_goal: "නව ඉලක්කයක්", no_savings: "ඉතිරිකිරීම් ඉලක්ක නොමැත.",
        saved: "ඉතිරි කළ", add_contribution: "දායකත්වය",
        spending_by_cat: "වර්ගය අනුව", income_vs_exp: "ආදායම vs වියදම",
        monthly_trend: "මාසික ප්‍රවණතාව", net_savings: "ශුද්ධ",
        this_month: "මෙම මාසය", last_month: "පසුගිය මාසය", last_7: "දින 7", last_3m: "මාස 3",
        all_time: "සියලු", export_pdf: "PDF",
        language: "භාෂාව", curr_symbol: "මුදල් ඒකකය", appearance: "පෙනුම",
        light_mode: "ලයිට් මෝඩ්", light_mode_desc: "ලයිට් තීමය",
        budget_limit: "මාසික අයවැය", app_security: "ආරක්ෂාව",
        enable_pin: "PIN සක්‍රිය", pin_desc: "ඇරීමේදී PIN",
        bio_login: "Biometric", bio_desc: "ඇඟිලි සලකුණ", change_pin: "PIN වෙනස්",
        update_pin: "PIN යාවත්කාලීන", data_mgt: "දත්ත කළමනාකරණය",
        export_csv: "CSV", backup_json: "JSON Backup", reset_data: "ඉවත් කරන්න",
        restore_backup: "Backup ආයාත", import_btn: "ආයාත", save_btn_short: "සේව්",
        current_pin_ph: "වත්මන් PIN", new_pin_ph: "නව PIN (ඉලක්කම් 6+)", confirm_pin_ph: "PIN තහවුරු",
        note_ph: "සටහන...", trip_name_ph: "Ella ගමන", goal_name_ph: "ලැප්ටොප්",
        loan_name_ph: "HNB ණය",
        add_transaction: "ගනුදෙනු", edit_transaction: "සංස්කරණය",
        expense: "වියදම", date: "දිනය", time: "වේලාව", amount: "මුදල",
        category: "වර්ගය", note: "සටහන", link_goal: "සංචාර/ඉලක්කය",
        recurring: "මාසිකව", save_btn: "සේව්", update_btn: "යාවත්කාලීන",
        personal_wallet: "-- පෞද්ගලික --", trip_prefix: "ගමන:", sav_prefix: "ඉලක්කය:",
        trip_name: "සංචාරය", budget_alloc: "බජට්", start_planning: "සැලසුම්",
        goal_name: "ඉලක්කය", target_amount: "ඉලක්ක මුදල", create_goal: "ඉලක්කය",
        loan_name_lbl: "නම / බැංකුව", loan_type: "වර්ගය", principal: "ප්‍රධාන",
        interest_rate: "පොලී %", duration: "කාලය (මාස)", est_installment: "මාසික:",
        total_payback: "මුළු:", calc_preview: "ගණනය", add_loan_btn: "ණය",
        personal_loan: "ණය", credit_card: "ක්‍රෙඩිට්", vehicle_loan: "වාහන", mortgage: "ගෙදර",
        tx_saved: "සේව් විය!", tx_updated: "යාවත්කාලීන!", tx_deleted: "මකා දමන ලදි.",
        trip_created: "සංචාරය!", goal_created: "ඉලක්කය!", loan_added: "ණය!",
        installment_paid: "ගෙවා ඇත!", loan_deleted: "ණය.", trip_deleted: "සංචාරය.",
        goal_deleted: "ඉලක්කය.", pin_updated: "PIN!", pin_incorrect: "PIN වැරදි!",
        pin_invalid: "PIN නොගැළපේ.", bio_enabled: "Biometric! 🎉",
        bio_disabled: "Biometric අක්‍රිය.", pin_security_on: "PIN ආරක්ෂාව.",
        pin_security_off: "PIN අක්‍රිය.", pin_cannot_disable: "ඔබේ encrypted දත්ත ආරක්ෂා කරන්නේ PIN එකෙන්, ඒක off කරන්න බෑ.", budget_saved: "අයවැය!",
        generating_pdf: "PDF...", pdf_success: "PDF!",
        confirm_pay: "{{name}} සඳහා {{amount}}?", confirm_del_loan: "ණය?",
        confirm_del_trip: "සංචාරය?", confirm_del_save: "ඉලක්කය?",
        confirm_del_tx: "ගනුදෙනුව?", confirm_reset: "අවවාදයයි: දත්ත ඉවත් වෙනවා!",
        restored_success: "ප්‍රතිෂ්ඨාපිතයි!", invalid_file: "ගොනුවක්.",
        new_category: "නව වර්ගය:", pct_done: "% සම්පූර්ණ",
        my_wallets: "මගේ ගිණුම්", wallets_desc: "සියලු ගිණුම් ශේෂ.",
        transfer: "හුවමාරුව", transfer_funds: "ගිණුම් හුවමාරුව",
        from_wallet: "සිට", to_wallet: "දක්වා", select_wallet: "ගිණුමක් තෝරන්න",
        confirm_transfer: "හුවමාරු කරන්න", transfer_note_ph: "හේතුව...",
        transfer_saved: "හුවමාරු!", all_wallets: "සියලු ගිණුම්",
        wallet_label: "ගිණුම", no_wallet: "-- ගිණුමක් නැත --", manage: "කළමනාකරණය",
        cat_budgets: "බජට් ප්‍රවර්ග", cat_budgets_desc: "ප්‍රවර්ගය අනුව මාසික සීමාව.",
        cat_budget_progress: "ප්‍රවර්ග බජට් (මෙම මාසය)",
        no_cat_budgets: "ප්‍රවර්ග බජට් නැත.", receipt_image: "රිසිට්",
        receipt_upload: "රූපයක් අමුණන්න", receipt_change: "වෙනස් කරන්න",
        recurring_added: "{{count}} ගනුදෙනු!",
        // Lent Money keys
        due_opt_title: "ගෙවිය යුතු දිනයක් දමන්න", due_opt_desc: "මුදල් ආපසු ලැබිය යුතු දිනය සටහන් කරන්න", interest_opt_title: "පොලියක් එකතු කරන්න", interest_opt_desc: "දුන් මුදලට පොලිය ගණනය කරන්න", interest_rate: "පොලී අනුපාතය (%)", per_month: "මාසයකට", per_year: "වසරකට", one_time: "එක් වරක්", interest_label: "පොලිය", total_due: "මුළු ලැබිය යුතු", int_ongoing: "සම්පූර්ණයෙන් ගෙවන තෙක් පොලිය දිනපතා එකතු වේ", due_on: "ගෙවිය යුතු", due_today: "අද ගෙවිය යුතුයි", due_in_days: "තව දින {{n}}", overdue_days: "දින {{n}} ක් ප්‍රමාදයි", select_date: "දිනය තෝරන්න", select_time: "වේලාව තෝරන්න", set_btn: "සකසන්න", cancel_btn: "අවලංගු", clear_btn: "මකන්න", today_btn: "අද", now_btn: "දැන්",
        lent_money_title: "ණය දුන් මුදල්", lent_money_desc: "මිතුරන්ට ණය දුන් මුදල් ලුහුබඳින්න.",
        add_lent: "ණය එකතු කරන්න", no_lent: "ණය දී ඇති ළඳ නොමැත.",
        lent_to: "නම", lent_amount: "ණය මුදල", lent_note: "සටහන", lent_date: "දිනය",
        lent_to_ph: "නාමය", lent_note_ph: "හේතුව...",
        mark_paid: "ගෙවා ඇතැයි සලකන්න", lent_paid: "ගෙවා ඇත ✓",
        lent_added: "ණය ලේඛනගත!", lent_deleted: "ඉවත් කළා.", lent_marked_paid: "ගෙවා ඇත!",
        confirm_mark_paid: "ගෙවා ඇතැයි සලකන්නද?", confirm_del_lent: "ළඳ ඉවත් කරන්නද?",
        last_paid: "අන්තිමට ගෙවූ දිනය", last_received: "අන්තිමට ලැබුණු දිනය", payment_history: "ගෙවීම් ඉතිහාසය",
        record_payment: "ගෙවීමක් සටහන් කරන්න", save_payment: "සුරකින්න", pay_amount: "මුදල",
        pay_date: "දිනය", pay_time: "වෙලාව", pay_full: "මුළු ඉතිරිය", original_amount: "දුන් මුදල",
        received: "ලැබුණු", still_owed: "ඉතිරි", paid_pct: "ගෙවූ", left_pct: "ඉතිරි",
        total_given: "මුළු දුන් ණය", total_received: "මුළු ලැබුණු", lent_on: "දුන් දිනය",
        edit_lent: "ණය සටහන සංස්කරණය", payment_saved: "ගෙවීම සටහන් කළා!", payment_deleted: "ගෙවීම ඉවත් කළා.",
        confirm_del_payment: "මේ ගෙවීම ඉවත් කරන්නද?", pay_too_much: "මුදල ඉතිරි ගණනට වඩා වැඩියි.",
        total_lent: "ඉතිරි ණය", report_wallet_filter: "ගිණුමෙන් පෙරන්න", all_wallets_filter: "සියලු ගිණුම්",
        // Subscriptions
        nav_subscriptions: "දායකත්ව", sub_title: "දායකත්ව & බිල්",
        sub_desc: "නිතිපතා ගෙවීම් කළමනාකරණය.", add_sub: "දායකත්වයක් එකතු කරන්න",
        no_subs: "දායකත්ව නොමැත.", sub_monthly_total: "මාසික වියදම",
        sub_due: "ගෙවිය යුතු", sub_due_today: "අද ගෙවිය යුතුයි!", sub_due_days: "දින {d}කින්",
        sub_paused: "නවතා ඇත", sub_mark_paid: "ගෙවා ඇත", sub_pause: "නතර කරන්න",
        sub_resume: "නැවත ආරම්භ", sub_billing_cycle: "ගෙවීම් ශ්‍රේණිය",
        sub_due_day: "ගෙවිය යුතු දිනය", sub_category: "වර්ගය",
        sub_color: "වර්ණය", sub_icon: "නිරූපකය",
        sub_added: "දායකත්වය එකතු!", sub_updated: "යාවත්කාලීන!",
        sub_deleted: "ඉවත් කළා.", sub_paused_msg: "නවතා ඇත.",
        sub_resumed_msg: "නැවත ආරම්භ.", sub_paid_msg: "ගෙවා ඇත!",
        sub_cycle_monthly: "මාසිකව", sub_cycle_yearly: "වාර්ෂිකව", sub_cycle_weekly: "සතිපතා",
        sub_upcoming: "ඉදිරි ගෙවීම්", sub_all: "සියලු දායකත්ව",
        // Investments
        nav_investments: "ආයෝජන", nav_converter: "මුදල් හුවමාරුව",
        inv_portfolio: "ආයෝජන ගොනුව", inv_desc: "FD, කොටස්, Crypto සහ රත්තරන් ලුහුබඳින්න",
        inv_add: "ආයෝජනයක් එකතු", inv_edit: "ආයෝජනය සංස්කරණය", inv_add_first: "පළමු ආයෝජනය",
        inv_name_lbl: "ආයෝජන නාමය", inv_type_lbl: "වර්ගය",
        inv_invested_lbl: "ආයෝජිත මුදල", inv_current_lbl: "වත්මන් අගය",
        inv_date_lbl: "ආරම්භ දිනය", inv_notes_lbl: "සටහන් (අවශ්‍ය නොවේ)",
        inv_total_invested: "මුළු ආයෝජනය", inv_current_value: "වත්මන් අගය", inv_gain_loss: "ලාභ / පාඩු",
        inv_empty: "ආයෝජන නොමැත", inv_empty_desc: "FD, කොටස්, Crypto හෝ රත්තරන් ආයෝජන එකතු කරන්න",
        inv_save: "ආයෝජනය සේව්", inv_update: "ආයෝජනය යාවත්කාලීන",
        inv_added: "ආයෝජනය එකතු! 🎉", inv_updated: "ආයෝජනය යාවත්කාලීන! ✓",
        inv_deleted: "ආයෝජනය ඉවත් කළා.", inv_confirm_del: "මෙම ආයෝජනය ඉවත් කරන්නද?",
        gold_details_lbl: "රත්තරන් තොරතුරු (Gold Details)", gold_carat_lbl: "කැරට් (Carat)",
        gold_buy_price_lbl: "මිල/ග්‍රෑම් (USD)", gold_weight_unit_lbl: "බර ඒකකය",
        gold_total_weight_lbl: "මුළු බර",
        gold_sovereign_opt: "Sovereign / පවුම (8g)",
        gold_hint: "1 Sovereign (පවුම) = ග්‍රෑම් 8 · ස්වර්ණාභරණ සඳහා 22K",
        gold_sovereign_btn: "පවුම",
        roi_tracking_lbl: "Live ROI ලුහුබැඳීම",
        qty_units_lbl: "ප්‍රමාණය (ඒකක)", buy_price_unit_lbl: "ඒකක මිල (USD)",
        fd_details_lbl: "FD තොරතුරු", fd_interest_lbl: "පොලී අනුපාතය (% වාර්ෂිකව)",
        fd_compound_lbl: "සංයෝගය", fd_maturity_lbl: "ශේෂ දිනය",
        fd_monthly: "මාසිකව", fd_quarterly: "කාර්තුව", fd_semi_annual: "අර්ධ-වාර්ෂික", fd_annual: "වාර්ෂිකව",
    },
    ta: {
        nav_dashboard: "முகப்பு", nav_wallet: "பரிவர்த்தனைகள்", nav_loans: "கடன்கள்",
        nav_trips: "பயணங்கள்", nav_savings: "சேமிப்பு", nav_reports: "பகுப்பாய்வு",
        nav_settings: "அமைப்புகள்", nav_lock: "பூட்டு",
        welcome: "மீண்டும் வருக", subtitle: "பாதுகாப்பான நிதி மேலாண்மை",
        wrong_pin: "❌ PIN தவறு!", dash_desc: "உங்கள் நிதி நிலைமை.",
        btn_new_trans: "புதிய பரிவர்த்தனை", total_balance: "மொத்த இருப்பு",
        cash_hand: "கையில் பணம்", income: "வருமானம்", expenses: "செலவுகள்",
        accumulated: "மொத்த திரட்டல்", recent_activity: "சமீபத்திய",
        view_all: "அனைத்தையும் காண்க", no_tx: "பரிவர்த்தனைகள் இல்லை.",
        wallet_title: "பரிவர்த்தனை வரலாறு", add_new: "புதியது சேர்",
        search_placeholder: "தேடவும்...", start_date: "தொடக்க", end_date: "இறுதி",
        no_results: "பரிவர்த்தனைகள் இல்லை.",
        loans_title: "கடன்கள்", loans_desc: "கடன்களை கண்காணிக்கவும்.",
        add_loan: "கடன் சேர்", total_debt: "மொத்த கடன்", monthly_liability: "மாதாந்திர தவணை",
        no_loans: "கடனில்லாதவர்! 🎉", installment: "தவணை", remaining: "மீதமுள்ளது",
        paid_months: "செலுத்தப்பட்டது", pay_installment: "தவணை செலுத்து", loan_paid: "கடன் முடிந்தது! 🎉",
        trips_title: "பயண திட்டமிடல்", trips_desc: "பயண பட்ஜெட்.",
        create_trip: "பயணம் உருவாக்கு", no_trips: "பயணங்கள் இல்லை.",
        budget: "பட்ஜெட்", spent: "செலவழித்தது", left: "மீதமுள்ளது", add_record: "பதிவு சேர்",
        savings_title: "சேமிப்பு இலக்குகள்", savings_desc: "கனவுகளுக்காக சேமிக்கவும்.",
        new_goal: "புதிய இலக்கு", no_savings: "சேமிப்பு இலக்குகள் இல்லை.",
        saved: "சேமிக்கப்பட்டது", add_contribution: "பங்களிப்பு சேர்",
        spending_by_cat: "வகையால் செலவு", income_vs_exp: "வருமானம் vs செலவு",
        monthly_trend: "மாதாந்திர போக்கு", net_savings: "நிகர",
        this_month: "இந்த மாதம்", last_month: "கடந்த மாதம்", last_7: "7 நாட்கள்",
        last_3m: "3 மாதங்கள்", all_time: "எல்லா நேரமும்", export_pdf: "PDF",
        language: "மொழி", curr_symbol: "நாணயம்", appearance: "தோற்றம்",
        light_mode: "லைட் மோட்", light_mode_desc: "ஒளிரும் தீம்",
        budget_limit: "மாதாந்திர பட்ஜெட்", app_security: "பாதுகாப்பு",
        enable_pin: "PIN இயக்கு", pin_desc: "தொடக்கத்தில் PIN",
        bio_login: "பயோமெட்ரிக்", bio_desc: "கைரேகை", change_pin: "PIN மாற்று",
        update_pin: "PIN புதுப்பி", data_mgt: "தரவு மேலாண்மை",
        export_csv: "CSV", backup_json: "JSON", reset_data: "மீட்டமை",
        restore_backup: "காப்புப்பிரதி", import_btn: "இறக்குமதி", save_btn_short: "சேமி",
        current_pin_ph: "தற்போதைய PIN", new_pin_ph: "புதிய PIN (6+ இலக்கங்கள்)", confirm_pin_ph: "உறுதிப்படுத்தவும்",
        note_ph: "குறிப்பு...", trip_name_ph: "Ella பயணம்", goal_name_ph: "லேப்டாப்",
        loan_name_ph: "HNB கடன்",
        add_transaction: "பரிவர்த்தனை சேர்", edit_transaction: "திருத்தம்",
        expense: "செலவு", date: "தேதி", time: "நேரம்", amount: "தொகை",
        category: "வகை", note: "குறிப்பு", link_goal: "பயணம் / இலக்கு",
        recurring: "மாதம்தோறும்", save_btn: "சேமி", update_btn: "புதுப்பி",
        personal_wallet: "-- தனிப்பட்ட --", trip_prefix: "பயணம்:", sav_prefix: "இலக்கு:",
        trip_name: "பயண பெயர்", budget_alloc: "பட்ஜெட்", start_planning: "திட்டமிடல்",
        goal_name: "இலக்கு பெயர்", target_amount: "இலக்கு தொகை", create_goal: "இலக்கு",
        loan_name_lbl: "பெயர் / வங்கி", loan_type: "வகை", principal: "அசல்",
        interest_rate: "வட்டி %", duration: "காலம் (மாதங்கள்)", est_installment: "மாதாந்திர:",
        total_payback: "மொத்த:", calc_preview: "கணக்கிடு", add_loan_btn: "கடன் சேர்",
        personal_loan: "தனிப்பட்ட கடன்", credit_card: "கிரெடிட் கார்டு",
        vehicle_loan: "வாகன கடன்", mortgage: "வீட்டுக் கடன்",
        tx_saved: "சேமிக்கப்பட்டது!", tx_updated: "புதுப்பிக்கப்பட்டது!",
        tx_deleted: "நீக்கப்பட்டது.", trip_created: "பயணம்!", goal_created: "இலக்கு!",
        loan_added: "கடன்!", installment_paid: "தவணை செலுத்தப்பட்டது!",
        loan_deleted: "கடன்.", trip_deleted: "பயணம்.", goal_deleted: "இலக்கு.",
        pin_updated: "PIN!", pin_incorrect: "PIN தவறு!", pin_invalid: "PIN பொருந்தவில்லை.",
        bio_enabled: "பயோமெட்ரிக்! 🎉", bio_disabled: "முடக்கப்பட்டது.",
        pin_security_on: "PIN பாதுகாப்பு.", pin_security_off: "PIN முடக்கம்.", pin_cannot_disable: "உங்கள் என்க்ரிப்ட் செய்யப்பட்ட தரவைப் பாதுகாக்க PIN தேவை — அதை முடக்க முடியாது.",
        budget_saved: "பட்ஜெட்!", generating_pdf: "PDF...", pdf_success: "PDF!",
        confirm_pay: "{{name}} க்கு {{amount}}?", confirm_del_loan: "நீக்கவா?",
        confirm_del_trip: "நீக்கவா?", confirm_del_save: "நீக்கவா?", confirm_del_tx: "நீக்கவா?",
        confirm_reset: "எல்லா தரவும் நீக்கப்படும்!",
        restored_success: "மீட்டெடுக்கப்பட்டது!", invalid_file: "தவறான கோப்பு.",
        new_category: "புதிய வகை:", pct_done: "% முடிந்தது",
        my_wallets: "என் கணக்குகள்", wallets_desc: "அனைத்து கணக்கு இருப்புகள்.",
        transfer: "பரிமாற்றம்", transfer_funds: "நிதி பரிமாற்றம்",
        from_wallet: "இருந்து", to_wallet: "வரை", select_wallet: "கணக்கை தேர்ந்தெடுக்கவும்",
        confirm_transfer: "பரிமாற்றம்", transfer_note_ph: "காரணம்...",
        transfer_saved: "பரிமாற்றம்!", all_wallets: "அனைத்து கணக்குகள்",
        wallet_label: "கணக்கு", no_wallet: "-- எதுவுமில்லை --", manage: "நிர்வகி",
        cat_budgets: "வகை பட்ஜெட்கள்", cat_budgets_desc: "மாதாந்திர வரம்பு.",
        cat_budget_progress: "வகை பட்ஜெட் (இந்த மாதம்)",
        no_cat_budgets: "வகை பட்ஜெட்கள் இல்லை.", receipt_image: "ரசீது",
        receipt_upload: "படம் இணை", receipt_change: "மாற்று",
        recurring_added: "{{count}} பரிவர்த்தனைகள்!",
        // Lent Money keys
        lent_money_title: "கடனாக கொடுத்தது", lent_money_desc: "நண்பர்களுக்கு கடனாக கொடுத்ததை கண்காணிக்கவும்.",
        add_lent: "கடன் சேர்", no_lent: "கடன் பதிவுகள் இல்லை.",
        lent_to: "பெயர்", lent_amount: "கடன் தொகை", lent_note: "குறிப்பு", lent_date: "தேதி",
        lent_to_ph: "பெயர்", lent_note_ph: "காரணம்...",
        mark_paid: "திருப்பிக் கொடுக்கப்பட்டது", lent_paid: "தீர்க்கப்பட்டது ✓",
        lent_added: "கடன் பதிவு சேர்க்கப்பட்டது!", lent_deleted: "நீக்கப்பட்டது.", lent_marked_paid: "தீர்க்கப்பட்டது!",
        confirm_mark_paid: "தீர்க்கப்பட்டதாக குறிக்கவா?", confirm_del_lent: "நீக்கவா?",
        total_lent: "மொத்த கடன் நிலுவை", report_wallet_filter: "கணக்கு வடிகட்டு", all_wallets_filter: "அனைத்து கணக்குகள்",
        // Investments
        nav_investments: "முதலீடுகள்", nav_converter: "நாணய மாற்றி",
        inv_portfolio: "முதலீட்டு பட்டியல்", inv_desc: "FD, பங்குகள், Crypto & தங்கம் கண்காணிக்கவும்",
        inv_add: "முதலீடு சேர்", inv_edit: "முதலீடு திருத்து", inv_add_first: "முதல் முதலீடு சேர்",
        inv_name_lbl: "முதலீட்டு பெயர்", inv_type_lbl: "வகை",
        inv_invested_lbl: "முதலீட்டு தொகை", inv_current_lbl: "தற்போதைய மதிப்பு",
        inv_date_lbl: "தொடக்க தேதி", inv_notes_lbl: "குறிப்புகள் (விருப்பமானது)",
        inv_total_invested: "மொத்த முதலீடு", inv_current_value: "தற்போதைய மதிப்பு", inv_gain_loss: "மொத்த லாபம் / நஷ்டம்",
        inv_empty: "முதலீடுகள் இல்லை", inv_empty_desc: "FD, பங்குகள், Crypto அல்லது தங்கம் சேர்க்கவும்",
        inv_save: "முதலீடு சேமி", inv_update: "முதலீடு புதுப்பி",
        inv_added: "முதலீடு சேர்க்கப்பட்டது! 🎉", inv_updated: "புதுப்பிக்கப்பட்டது! ✓",
        inv_deleted: "நீக்கப்பட்டது.", inv_confirm_del: "இந்த முதலீட்டை நீக்கவா?",
        gold_details_lbl: "தங்க விவரங்கள்", gold_carat_lbl: "கேரட் (Carat)",
        gold_buy_price_lbl: "விலை/கிராம் (USD)", gold_weight_unit_lbl: "எடை அலகு",
        gold_total_weight_lbl: "மொத்த எடை",
        gold_sovereign_opt: "சார்வரன் / பவுன் (8g)",
        gold_hint: "1 பவுன் = 8 கிராம் · நகைகளுக்கு 22K பயன்படுத்தப்படுகிறது",
        gold_sovereign_btn: "பவுன்",
        roi_tracking_lbl: "நேரடி ROI கண்காணிப்பு",
        qty_units_lbl: "அளவு (அலகுகள்)", buy_price_unit_lbl: "ஒரு அலகு விலை (USD)",
        fd_details_lbl: "FD விவரங்கள்", fd_interest_lbl: "வட்டி விகிதம் (% ஆண்டுக்கு)",
        fd_compound_lbl: "கூட்டு வட்டி", fd_maturity_lbl: "முதிர்வு தேதி",
        fd_monthly: "மாதாந்திர", fd_quarterly: "காலாண்டு", fd_semi_annual: "அரை-ஆண்டு", fd_annual: "வருடாந்திர",
    },
    hi: {
        nav_dashboard: "डैशबोर्ड", nav_wallet: "लेन-देन", nav_loans: "ऋण",
        nav_trips: "यात्राएं", nav_savings: "बचत", nav_reports: "विश्लेषण",
        nav_settings: "सेटिंग्स", nav_lock: "लॉक करें",
        welcome: "वापसी पर स्वागत", subtitle: "सुरक्षित वित्त प्रबंधन",
        wrong_pin: "❌ गलत PIN!", dash_desc: "आपकी वित्तीय स्थिति।",
        btn_new_trans: "नया लेन-देन", total_balance: "कुल शेष",
        cash_hand: "हाथ में नकद", income: "आय", expenses: "व्यय",
        accumulated: "कुल जमा", recent_activity: "हालिया गतिविधि",
        view_all: "सभी देखें", no_tx: "कोई लेन-देन नहीं।",
        wallet_title: "लेन-देन इतिहास", add_new: "नया जोड़ें",
        search_placeholder: "खोजें...", start_date: "आरंभ तिथि", end_date: "अंतिम तिथि",
        no_results: "कोई लेन-देन नहीं।",
        loans_title: "ऋण और क्रेडिट", loans_desc: "ऋणों को ट्रैक करें।",
        add_loan: "ऋण जोड़ें", total_debt: "कुल बकाया", monthly_liability: "मासिक किश्त",
        no_loans: "ऋण मुक्त! 🎉", installment: "किश्त", remaining: "शेष",
        paid_months: "चुकाया", pay_installment: "किश्त चुकाएं", loan_paid: "ऋण चुका! 🎉",
        trips_title: "यात्रा योजनाकार", trips_desc: "यात्राओं के लिए अलग बजट।",
        create_trip: "यात्रा बनाएं", no_trips: "कोई यात्रा नहीं।",
        budget: "बजट", spent: "खर्च", left: "शेष", add_record: "रिकॉर्ड जोड़ें",
        savings_title: "बचत लक्ष्य", savings_desc: "सपनों के लिए बचत।",
        new_goal: "नया लक्ष्य", no_savings: "कोई बचत लक्ष्य नहीं।",
        saved: "बचाया गया", add_contribution: "योगदान जोड़ें",
        spending_by_cat: "श्रेणी अनुसार व्यय", income_vs_exp: "आय बनाम व्यय",
        monthly_trend: "मासिक प्रवृत्ति", net_savings: "शुद्ध",
        this_month: "इस महीने", last_month: "पिछले महीने", last_7: "पिछले 7 दिन",
        last_3m: "पिछले 3 महीने", all_time: "सभी समय", export_pdf: "PDF",
        language: "भाषा", curr_symbol: "मुद्रा", appearance: "दिखावट",
        light_mode: "लाइट मोड", light_mode_desc: "लाइट थीम",
        budget_limit: "मासिक बजट सीमा", app_security: "सुरक्षा",
        enable_pin: "PIN सक्षम", pin_desc: "शुरू पर PIN", bio_login: "बायोमेट्रिक", bio_desc: "फिंगरप्रिंट",
        change_pin: "PIN बदलें", update_pin: "PIN अपडेट", data_mgt: "डेटा प्रबंधन",
        export_csv: "CSV", backup_json: "JSON बैकअप", reset_data: "डेटा हटाएं",
        restore_backup: "बैकअप पुनर्स्थापित", import_btn: "आयात", save_btn_short: "सहेजें",
        current_pin_ph: "वर्तमान PIN", new_pin_ph: "नया PIN (6+ अंक)", confirm_pin_ph: "PIN पुष्टि",
        note_ph: "संक्षिप्त विवरण...", trip_name_ph: "Ella यात्रा", goal_name_ph: "लैपटॉप",
        loan_name_ph: "HNB ऋण",
        add_transaction: "लेन-देन जोड़ें", edit_transaction: "संपादित करें",
        expense: "व्यय", date: "तारीख", time: "समय", amount: "राशि",
        category: "श्रेणी", note: "टिप्पणी", link_goal: "यात्रा / लक्ष्य",
        recurring: "मासिक दोहराएं", save_btn: "लेन-देन सहेजें", update_btn: "अपडेट",
        personal_wallet: "-- व्यक्तिगत --", trip_prefix: "यात्रा:", sav_prefix: "लक्ष्य:",
        trip_name: "यात्रा का नाम", budget_alloc: "बजट आवंटन", start_planning: "योजना शुरू",
        goal_name: "लक्ष्य का नाम", target_amount: "लक्ष्य राशि", create_goal: "लक्ष्य बनाएं",
        loan_name_lbl: "नाम / बैंक", loan_type: "प्रकार", principal: "मूल राशि",
        interest_rate: "ब्याज दर %", duration: "अवधि (महीने)", est_installment: "मासिक किश्त:",
        total_payback: "कुल:", calc_preview: "गणना", add_loan_btn: "ऋण जोड़ें",
        personal_loan: "व्यक्तिगत ऋण", credit_card: "क्रेडिट कार्ड",
        vehicle_loan: "वाहन ऋण", mortgage: "गृह ऋण",
        tx_saved: "सहेजा गया!", tx_updated: "अपडेट!", tx_deleted: "हटाया गया.",
        trip_created: "यात्रा!", goal_created: "लक्ष्य!", loan_added: "ऋण!",
        installment_paid: "किश्त चुका दी!", loan_deleted: "ऋण.", trip_deleted: "यात्रा.",
        goal_deleted: "लक्ष्य.", pin_updated: "PIN!", pin_incorrect: "PIN गलत!",
        pin_invalid: "PIN मेल नहीं.", bio_enabled: "बायोमेट्रिक! 🎉",
        bio_disabled: "बायोमेट्रिक अक्षम.", pin_security_on: "PIN सुरक्षा.",
        pin_security_off: "PIN अक्षम.", pin_cannot_disable: "आपका एन्क्रिप्टेड डेटा सुरक्षित रखने के लिए PIN ज़रूरी है — इसे बंद नहीं किया जा सकता.", budget_saved: "बजट!",
        generating_pdf: "PDF...", pdf_success: "PDF!",
        confirm_pay: "{{name}} के लिए {{amount}}?", confirm_del_loan: "हटाएं?",
        confirm_del_trip: "हटाएं?", confirm_del_save: "हटाएं?", confirm_del_tx: "हटाएं?",
        confirm_reset: "चेतावनी: सभी डेटा हट जाएगा!",
        restored_success: "पुनर्स्थापित!", invalid_file: "अमान्य फ़ाइल.",
        new_category: "नई श्रेणी:", pct_done: "% पूर्ण",
        my_wallets: "मेरे खाते", wallets_desc: "सभी खातों की शेष राशि.",
        transfer: "स्थानांतरण", transfer_funds: "धनराशि स्थानांतरण",
        from_wallet: "से", to_wallet: "को", select_wallet: "खाता चुनें",
        confirm_transfer: "स्थानांतरण करें", transfer_note_ph: "कारण...",
        transfer_saved: "स्थानांतरण!", all_wallets: "सभी खाते",
        wallet_label: "खाता", no_wallet: "-- कोई नहीं --", manage: "प्रबंधन",
        cat_budgets: "श्रेणी बजट", cat_budgets_desc: "मासिक सीमा।",
        cat_budget_progress: "श्रेणी बजट (इस महीने)",
        no_cat_budgets: "श्रेणी बजट नहीं.", receipt_image: "रसीद",
        receipt_upload: "छवि संलग्न करें", receipt_change: "बदलें",
        recurring_added: "{{count}} लेन-देन!",
        // Lent Money keys
        lent_money_title: "उधार दिया गया पैसा", lent_money_desc: "दोस्तों को दिए उधार को ट्रैक करें।",
        add_lent: "उधार जोड़ें", no_lent: "कोई उधार रिकॉर्ड नहीं।",
        lent_to: "नाम / व्यक्ति", lent_amount: "उधार राशि", lent_note: "टिप्पणी", lent_date: "तारीख",
        lent_to_ph: "नाम", lent_note_ph: "कारण...",
        mark_paid: "वापस मिला", lent_paid: "चुका दिया ✓",
        lent_added: "उधार दर्ज किया गया!", lent_deleted: "हटाया गया.", lent_marked_paid: "चुका दिया गया!",
        confirm_mark_paid: "वापस मिला के रूप में चिह्नित करें?", confirm_del_lent: "हटाएं?",
        total_lent: "कुल बकाया उधार", report_wallet_filter: "खाते से फ़िल्टर करें", all_wallets_filter: "सभी खाते",
        // Investments
        nav_investments: "निवेश", nav_converter: "मुद्रा परिवर्तक",
        inv_portfolio: "निवेश पोर्टफोलियो", inv_desc: "FD, स्टॉक, क्रिप्टो और सोना ट्रैक करें",
        inv_add: "निवेश जोड़ें", inv_edit: "निवेश संपादित करें", inv_add_first: "पहला निवेश जोड़ें",
        inv_name_lbl: "निवेश का नाम", inv_type_lbl: "प्रकार",
        inv_invested_lbl: "निवेश राशि", inv_current_lbl: "वर्तमान मूल्य",
        inv_date_lbl: "आरंभ तिथि", inv_notes_lbl: "नोट्स (वैकल्पिक)",
        inv_total_invested: "कुल निवेश", inv_current_value: "वर्तमान मूल्य", inv_gain_loss: "कुल लाभ / हानि",
        inv_empty: "कोई निवेश नहीं", inv_empty_desc: "FD, स्टॉक, क्रिप्टो या सोना जोड़ें",
        inv_save: "निवेश सहेजें", inv_update: "निवेश अपडेट",
        inv_added: "निवेश जोड़ा! 🎉", inv_updated: "अपडेट! ✓",
        inv_deleted: "निवेश हटाया गया.", inv_confirm_del: "यह निवेश हटाएं?",
        gold_details_lbl: "सोने की जानकारी", gold_carat_lbl: "कैरेट",
        gold_buy_price_lbl: "खरीद मूल्य/ग्राम (USD)", gold_weight_unit_lbl: "वजन इकाई",
        gold_total_weight_lbl: "कुल वजन",
        gold_sovereign_opt: "Sovereign / पवन (8g)",
        gold_hint: "1 Sovereign = 8 ग्राम · 22K आमतौर पर गहनों के लिए",
        gold_sovereign_btn: "पवन",
        roi_tracking_lbl: "Live ROI ट्रैकिंग",
        qty_units_lbl: "मात्रा (इकाइयाँ)", buy_price_unit_lbl: "प्रति इकाई मूल्य (USD)",
        fd_details_lbl: "FD विवरण", fd_interest_lbl: "ब्याज दर (% प्रति वर्ष)",
        fd_compound_lbl: "चक्रवृद्धि", fd_maturity_lbl: "परिपक्वता तिथि",
        fd_monthly: "मासिक", fd_quarterly: "त्रैमासिक", fd_semi_annual: "अर्ध-वार्षिक", fd_annual: "वार्षिक",
    },

    ar: {
        nav_dashboard: "لوحة التحكم", nav_wallet: "المعاملات", nav_loans: "القروض والائتمان",
        nav_trips: "الرحلات", nav_savings: "المدخرات", nav_reports: "التحليلات",
        nav_settings: "الإعدادات", nav_lock: "قفل التطبيق", nav_converter: "محوّل العملات", nav_investments: "الاستثمارات",
        welcome: "مرحباً بعودتك", subtitle: "إدارة مالية شخصية آمنة",
        wrong_pin: "❌ رمز PIN خاطئ! حاول مرة أخرى.",
        dash_desc: "نظرة عامة على وضعك المالي.",
        btn_new_trans: "معاملة جديدة", total_balance: "إجمالي الرصيد",
        cash_hand: "النقد المتوفر", income: "الدخل", expenses: "المصروفات",
        accumulated: "إجمالي المتراكم", recent_activity: "النشاط الأخير",
        view_all: "عرض الكل", no_tx: "لا توجد معاملات بعد.",
        wallet_title: "سجل المعاملات", add_new: "إضافة جديد",
        search_placeholder: "ابحث بالملاحظة أو الفئة...",
        start_date: "تاريخ البداية", end_date: "تاريخ النهاية",
        no_results: "لا توجد معاملات في هذه الفترة.",
        loans_title: "القروض والائتمان", loans_desc: "تابع ديونك وسداداتك.",
        add_loan: "إضافة قرض/بطاقة", total_debt: "إجمالي الدين المستحق",
        monthly_liability: "الأقساط الشهرية", no_loans: "أنت بلا ديون! 🎉",
        installment: "القسط", remaining: "المتبقي",
        paid_months: "المدفوع", pay_installment: "دفع القسط",
        loan_paid: "تم سداد القرض بالكامل! 🎉",
        trips_title: "مخطط الرحلات", trips_desc: "أدر ميزانيات الرحلات بشكل منفصل.",
        create_trip: "إنشاء رحلة", no_trips: "لا توجد رحلات بعد. خطّط لمغامرتك القادمة!",
        budget: "الميزانية", spent: "المصروف", left: "المتبقي", add_record: "إضافة سجل",
        savings_title: "أهداف الادخار", savings_desc: "ادخر لتحقيق أحلامك.",
        new_goal: "هدف جديد", no_savings: "لا توجد أهداف ادخار بعد.",
        saved: "المدّخر", add_contribution: "إضافة مساهمة",
        spending_by_cat: "الإنفاق حسب الفئة", income_vs_exp: "الدخل مقابل المصروفات",
        monthly_trend: "الاتجاه الشهري (6 أشهر)", net_savings: "الصافي",
        this_month: "هذا الشهر", last_month: "الشهر الماضي", last_7: "آخر 7 أيام",
        last_3m: "آخر 3 أشهر", all_time: "كل الوقت", export_pdf: "تصدير PDF",
        language: "اللغة", curr_symbol: "العملة", appearance: "المظهر",
        light_mode: "الوضع الفاتح", light_mode_desc: "التبديل إلى المظهر الفاتح",
        budget_limit: "حد الميزانية الشهرية", app_security: "الأمان",
        enable_pin: "تفعيل حماية PIN", pin_desc: "طلب PIN عند التشغيل",
        bio_login: "فتح بالبصمة", bio_desc: "بصمة الإصبع / بصمة الوجه",
        change_pin: "تغيير PIN", update_pin: "تحديث PIN",
        data_mgt: "إدارة البيانات", export_csv: "تصدير CSV",
        backup_json: "نسخ احتياطي JSON", reset_data: "مسح جميع البيانات",
        restore_backup: "استعادة نسخة احتياطية (ملف JSON)", import_btn: "استيراد",
        save_btn_short: "حفظ",
        current_pin_ph: "PIN الحالي", new_pin_ph: "PIN جديد (6 أرقام أو أكثر)", confirm_pin_ph: "تأكيد PIN",
        note_ph: "وصف قصير...", trip_name_ph: "مثال: رحلة إلى دبي",
        goal_name_ph: "مثال: لابتوب جديد", loan_name_ph: "مثال: قرض شخصي - بنك الإمارات دبي الوطني",
        add_transaction: "إضافة معاملة", edit_transaction: "تعديل المعاملة",
        expense: "مصروف", date: "التاريخ", time: "الوقت", amount: "المبلغ",
        category: "الفئة", note: "ملاحظة", link_goal: "ربط برحلة / هدف",
        recurring: "تكرار شهري (متكرر)", save_btn: "حفظ المعاملة",
        update_btn: "تحديث المعاملة", personal_wallet: "-- المحفظة الشخصية --",
        trip_prefix: "رحلة:", sav_prefix: "هدف:",
        trip_name: "اسم الرحلة", budget_alloc: "تخصيص الميزانية", start_planning: "ابدأ التخطيط",
        goal_name: "اسم الهدف", target_amount: "المبلغ المستهدف", create_goal: "إنشاء هدف",
        loan_name_lbl: "الاسم / البنك", loan_type: "النوع", principal: "المبلغ الأساسي",
        interest_rate: "نسبة الفائدة (% سنوياً)", duration: "المدة (بالأشهر)",
        est_installment: "القسط الشهري التقديري:",
        total_payback: "إجمالي السداد:", calc_preview: "معاينة الحساب", add_loan_btn: "إضافة قرض",
        personal_loan: "قرض شخصي", credit_card: "بطاقة ائتمان",
        vehicle_loan: "قرض سيارة", mortgage: "رهن عقاري",
        tx_saved: "تم حفظ المعاملة!", tx_updated: "تم تحديث المعاملة!",
        tx_deleted: "تم حذف المعاملة.", trip_created: "تم إنشاء خطة الرحلة!",
        goal_created: "تم إنشاء هدف الادخار!", loan_added: "تمت إضافة القرض!",
        installment_paid: "تم دفع القسط وتسجيله!",
        loan_deleted: "تم حذف القرض.", trip_deleted: "تم حذف الرحلة.",
        goal_deleted: "تم حذف الهدف.", pin_updated: "تم تحديث PIN بأمان!",
        pin_incorrect: "PIN الحالي غير صحيح!",
        pin_invalid: "رمز PIN غير صالح أو غير متطابق.",
        bio_enabled: "تم تفعيل الدخول بالبصمة! 🎉",
        bio_disabled: "تم إيقاف الدخول بالبصمة.",
        pin_security_on: "تم تفعيل حماية PIN.", pin_security_off: "تم إيقاف حماية PIN.", pin_cannot_disable: "يحمي PIN بياناتك المشفّرة ولا يمكن إيقافه.",
        budget_saved: "تم حفظ حد الميزانية!",
        generating_pdf: "جارٍ إنشاء PDF...", pdf_success: "تم تنزيل PDF!",
        confirm_pay: "هل تريد دفع قسط بقيمة {{amount}} لـ {{name}}؟",
        confirm_del_loan: "حذف سجل هذا القرض؟",
        confirm_del_trip: "حذف الرحلة؟ ستبقى السجلات.",
        confirm_del_save: "حذف الهدف؟ ستبقى السجلات.",
        confirm_del_tx: "حذف هذه المعاملة؟",
        confirm_reset: "تحذير: سيؤدي هذا إلى حذف جميع بياناتك! خذ نسخة احتياطية أولاً.",
        restored_success: "تمت استعادة البيانات! سيُعاد تحميل التطبيق.", invalid_file: "ملف النسخة الاحتياطية غير صالح.",
        new_category: "أدخل اسم الفئة الجديدة:", pct_done: "% مكتمل",
        // New V5 keys
        my_wallets: "محافظي", wallets_desc: "تابع الأرصدة في جميع الحسابات.",
        transfer: "تحويل", transfer_funds: "تحويل الأموال",
        from_wallet: "من حساب", to_wallet: "إلى حساب",
        select_wallet: "اختر الحساب", confirm_transfer: "تأكيد التحويل",
        transfer_note_ph: "مثال: تحويل الأموال إلى البنك...",
        transfer_saved: "تم تسجيل التحويل!", all_wallets: "في جميع المحافظ",
        wallet_label: "المحفظة / الحساب", no_wallet: "-- أي حساب / غير محدد --",
        manage: "إدارة",
        cat_budgets: "ميزانيات الفئات", cat_budgets_desc: "حدّد سقف الإنفاق الشهري لكل فئة.",
        cat_budget_progress: "تقدّم ميزانية الفئات (هذا الشهر)",
        no_cat_budgets: "لم يتم تحديد ميزانيات للفئات. اضبطها من الإعدادات.",
        receipt_image: "الإيصال / الإثبات", receipt_upload: "إرفاق صورة",
        receipt_change: "تغيير الصورة", recurring_added: "تمت إضافة {{count}} معاملة متكررة.",
        add_wallet: "إضافة محفظة", edit_wallet: "تعديل المحفظة", wallet_name: "اسم المحفظة",
        wallet_type: "النوع", wallet_color: "اللون", wallet_icon: "الأيقونة",
        edit_trip: "تعديل الرحلة", edit_goal: "تعديل الهدف",
        wallet_updated: "تم تحديث المحفظة!", wallet_added: "تمت إضافة المحفظة!",
        edit_loan_title: "تعديل القرض / البطاقة",
        // Lent Money keys
        due_opt_title: "تحديد تاريخ استحقاق", due_opt_desc: "سجّل التاريخ الذي يجب إرجاع المبلغ فيه", interest_opt_title: "إضافة فائدة", interest_opt_desc: "احتساب فائدة على المبلغ المُقرَض", interest_rate: "نسبة الفائدة (%)", per_month: "شهرياً", per_year: "سنوياً", one_time: "مرة واحدة", interest_label: "الفائدة", total_due: "الإجمالي المستحق", int_ongoing: "تتراكم الفائدة يومياً حتى السداد الكامل", due_on: "الاستحقاق", due_today: "مستحق اليوم", due_in_days: "متبقي {{n}} يوم", overdue_days: "متأخر {{n}} يوم", select_date: "اختر التاريخ", select_time: "اختر الوقت", set_btn: "تعيين", cancel_btn: "إلغاء", clear_btn: "مسح", today_btn: "اليوم", now_btn: "الآن",
        lent_money_title: "الأموال المُقرَضة (مستحقة لي)", lent_money_desc: "تابع الأموال التي أقرضتها للأصدقاء.",
        add_lent: "إضافة قرض لشخص", no_lent: "لا توجد أموال مُقرَضة. استخدم الزر أعلاه للإضافة.",
        lent_to: "الشخص / الاسم", lent_amount: "المبلغ المُقرَض", lent_note: "ملاحظة / السبب", lent_date: "تاريخ الإقراض",
        lent_to_ph: "مثال: أحمد", lent_note_ph: "مثال: غداء، طارئ...",
        mark_paid: "تحديد كمدفوع", lent_paid: "تمت التسوية ✓",
        lent_added: "تم تسجيل القرض!", lent_deleted: "تم حذف السجل.", lent_marked_paid: "تمت التسوية!",
        confirm_mark_paid: "تحديد هذا كمدفوع / مُسوّى؟", confirm_del_lent: "حذف سجل هذا القرض؟",
        total_lent: "إجمالي المبالغ المُقرَضة المستحقة",
        last_paid: "آخر دفعة", last_received: "آخر استلام", payment_history: "سجل الدفعات",
        record_payment: "تسجيل دفعة", save_payment: "حفظ الدفعة", pay_amount: "المبلغ",
        pay_date: "التاريخ", pay_time: "الوقت", pay_full: "دفع كامل الرصيد", original_amount: "المُقرَض",
        received: "المستلم", still_owed: "المتبقي المستحق", paid_pct: "المدفوع", left_pct: "المتبقي",
        total_given: "إجمالي المُقرَض", total_received: "إجمالي المستلم", lent_on: "تاريخ الإقراض",
        edit_lent: "تعديل سجل القرض", payment_saved: "تم تسجيل الدفعة!", payment_deleted: "تم حذف الدفعة.",
        confirm_del_payment: "حذف سجل هذه الدفعة؟", pay_too_much: "المبلغ أكبر من الرصيد المتبقي.",
        // Report wallet filter keys
        report_wallet_filter: "تصفية حسب المحفظة", all_wallets_filter: "جميع المحافظ",
        // Subscriptions
        nav_subscriptions: "الاشتراكات", sub_title: "الاشتراكات والفواتير",
        sub_desc: "تابع الخدمات المتكررة وتواريخ الاستحقاق.", add_sub: "إضافة اشتراك",
        no_subs: "لا توجد اشتراكات بعد.", sub_monthly_total: "التكلفة الشهرية",
        sub_due: "الاستحقاق", sub_due_today: "مستحق اليوم!", sub_due_days: "مستحق خلال {d} أيام",
        sub_paused: "متوقف مؤقتاً", sub_mark_paid: "تحديد كمدفوع", sub_pause: "إيقاف مؤقت",
        sub_resume: "استئناف", sub_billing_cycle: "دورة الفوترة",
        sub_due_day: "يوم الاستحقاق", sub_category: "الفئة",
        sub_color: "اللون", sub_icon: "الأيقونة",
        sub_added: "تمت إضافة الاشتراك!", sub_updated: "تم تحديث الاشتراك!",
        sub_deleted: "تم حذف الاشتراك.", sub_paused_msg: "تم الإيقاف المؤقت.",
        sub_resumed_msg: "تم الاستئناف.", sub_paid_msg: "تم التحديد كمدفوع!",
        sub_cycle_monthly: "شهري", sub_cycle_yearly: "سنوي", sub_cycle_weekly: "أسبوعي",
        sub_upcoming: "المدفوعات القادمة", sub_all: "جميع الاشتراكات",
        // Investments
        nav_investments: "الاستثمارات", nav_converter: "محوّل العملات",
        inv_portfolio: "المحفظة الاستثمارية", inv_desc: "تابع الودائع الثابتة والأسهم والعملات الرقمية والذهب في مكان واحد",
        inv_add: "إضافة استثمار", inv_edit: "تعديل الاستثمار", inv_add_first: "أضف أول استثمار",
        inv_name_lbl: "اسم الاستثمار", inv_type_lbl: "النوع",
        inv_invested_lbl: "المبلغ الأساسي / المستثمر", inv_current_lbl: "القيمة الحالية",
        inv_date_lbl: "تاريخ البداية", inv_notes_lbl: "ملاحظات (اختياري)",
        inv_total_invested: "إجمالي المستثمر", inv_current_value: "القيمة الحالية", inv_gain_loss: "إجمالي الربح / الخسارة",
        inv_empty: "لا توجد استثمارات بعد", inv_empty_desc: "أضف ودائعك الثابتة أو أسهمك أو عملاتك الرقمية أو ذهبك لبدء المتابعة",
        inv_save: "حفظ الاستثمار", inv_update: "تحديث الاستثمار",
        inv_added: "تمت إضافة الاستثمار! 🎉", inv_updated: "تم تحديث الاستثمار! ✓",
        inv_deleted: "تم حذف الاستثمار.", inv_confirm_del: "حذف هذا الاستثمار؟",
        gold_details_lbl: "تفاصيل الذهب", gold_carat_lbl: "العيار",
        gold_buy_price_lbl: "سعر الشراء/غرام (USD)", gold_weight_unit_lbl: "وحدة الوزن",
        gold_total_weight_lbl: "الوزن الإجمالي",
        gold_sovereign_opt: "Sovereign / جنيه ذهب (8 غ)",
        gold_hint: "1 Sovereign (جنيه ذهب) = 8 غرامات · عيار 22 يُستخدم عادةً للمجوهرات",
        gold_sovereign_btn: "جنيه",
        roi_tracking_lbl: "تتبّع العائد المباشر (ROI)",
        qty_units_lbl: "الكمية (وحدات)", buy_price_unit_lbl: "سعر الشراء للوحدة (USD)",
        fd_details_lbl: "تفاصيل الوديعة الثابتة", fd_interest_lbl: "نسبة الفائدة (% سنوياً)",
        fd_compound_lbl: "الفائدة المركّبة", fd_maturity_lbl: "تاريخ الاستحقاق",
        fd_monthly: "شهري", fd_quarterly: "ربع سنوي", fd_semi_annual: "نصف سنوي", fd_annual: "سنوي",
    }
};

// ============================================================
// CAT ICONS
// ============================================================
const CAT_ICONS = {
    'Food': { icon: 'fa-utensils', color: 'bg-orange-500/20 text-orange-400' },
    'Transport': { icon: 'fa-car', color: 'bg-blue-500/20 text-blue-400' },
    'Shopping': { icon: 'fa-bag-shopping', color: 'bg-pink-500/20 text-pink-400' },
    'Bills': { icon: 'fa-file-invoice', color: 'bg-red-500/20 text-red-400' },
    'Entertainment': { icon: 'fa-gamepad', color: 'bg-purple-500/20 text-purple-400' },
    'Salary': { icon: 'fa-briefcase', color: 'bg-green-500/20 text-green-400' },
    'Health': { icon: 'fa-heart-pulse', color: 'bg-red-400/20 text-red-300' },
    'Education': { icon: 'fa-graduation-cap', color: 'bg-cyan-500/20 text-cyan-400' },
    'Loan Repayment': { icon: 'fa-credit-card', color: 'bg-violet-500/20 text-violet-400' },
    'Other': { icon: 'fa-ellipsis', color: 'bg-slate-500/20 text-slate-400' },
};

// App-wide config values that used to be hardcoded inline (e.g. a personal
// email baked into a mailto: link). Edit this object, not the code that uses it.
window.APP_CONFIG = {
    version: '6.0.0',
    supportEmail: 'bgpakarshana@gmail.com',
    privacyPolicyUrl: 'https://bgpakarshana.github.io/ALONE-MANAGEMENT/privacy-policy.html',
    accountDeletionUrl: 'https://bgpakarshana.github.io/ALONE-MANAGEMENT/account-deletion.html',
    repoUrl: 'https://github.com/bgpakarshana/ALONE-MANAGEMENT'
};

const DEFAULT_CATEGORIES = ['Food','Transport','Shopping','Bills','Entertainment','Salary','Health','Education','Loan Repayment','Other'];

const EXPENSE_CATS = ['Food','Transport','Shopping','Bills','Entertainment','Health','Education','Loan Repayment','Other'];

const DEFAULT_WALLETS = [
    { id: 1, name: 'Cash', type: 'Cash', icon: 'fa-money-bill-wave', color: '#10b981' },
    { id: 2, name: 'Bank Account', type: 'Bank', icon: 'fa-building-columns', color: '#3b82f6' },
    { id: 3, name: 'Mobile Wallet', type: 'Digital', icon: 'fa-mobile-screen', color: '#8b5cf6' },
];

// ============================================================
// ALL WORLD CURRENCIES — for Live Converter
// ============================================================
const ALL_CURRENCIES = [
    { code:'AED',flag:'🇦🇪',name:'UAE Dirham' },
    { code:'AFN',flag:'🇦🇫',name:'Afghan Afghani' },
    { code:'ALL',flag:'🇦🇱',name:'Albanian Lek' },
    { code:'AMD',flag:'🇦🇲',name:'Armenian Dram' },
    { code:'ANG',flag:'🇳🇱',name:'NL Antillean Guilder' },
    { code:'AOA',flag:'🇦🇴',name:'Angolan Kwanza' },
    { code:'ARS',flag:'🇦🇷',name:'Argentine Peso' },
    { code:'AUD',flag:'🇦🇺',name:'Australian Dollar' },
    { code:'AWG',flag:'🇦🇼',name:'Aruban Florin' },
    { code:'AZN',flag:'🇦🇿',name:'Azerbaijani Manat' },
    { code:'BAM',flag:'🇧🇦',name:'Bosnia Mark' },
    { code:'BBD',flag:'🇧🇧',name:'Barbadian Dollar' },
    { code:'BDT',flag:'🇧🇩',name:'Bangladeshi Taka' },
    { code:'BGN',flag:'🇧🇬',name:'Bulgarian Lev' },
    { code:'BHD',flag:'🇧🇭',name:'Bahraini Dinar' },
    { code:'BIF',flag:'🇧🇮',name:'Burundian Franc' },
    { code:'BMD',flag:'🇧🇲',name:'Bermudan Dollar' },
    { code:'BND',flag:'🇧🇳',name:'Brunei Dollar' },
    { code:'BOB',flag:'🇧🇴',name:'Bolivian Boliviano' },
    { code:'BRL',flag:'🇧🇷',name:'Brazilian Real' },
    { code:'BSD',flag:'🇧🇸',name:'Bahamian Dollar' },
    { code:'BTN',flag:'🇧🇹',name:'Bhutanese Ngultrum' },
    { code:'BWP',flag:'🇧🇼',name:'Botswana Pula' },
    { code:'BYN',flag:'🇧🇾',name:'Belarusian Ruble' },
    { code:'BZD',flag:'🇧🇿',name:'Belize Dollar' },
    { code:'CAD',flag:'🇨🇦',name:'Canadian Dollar' },
    { code:'CDF',flag:'🇨🇩',name:'Congolese Franc' },
    { code:'CHF',flag:'🇨🇭',name:'Swiss Franc' },
    { code:'CLP',flag:'🇨🇱',name:'Chilean Peso' },
    { code:'CNY',flag:'🇨🇳',name:'Chinese Yuan' },
    { code:'COP',flag:'🇨🇴',name:'Colombian Peso' },
    { code:'CRC',flag:'🇨🇷',name:'Costa Rican Colón' },
    { code:'CUP',flag:'🇨🇺',name:'Cuban Peso' },
    { code:'CVE',flag:'🇨🇻',name:'Cape Verdean Escudo' },
    { code:'CZK',flag:'🇨🇿',name:'Czech Koruna' },
    { code:'DJF',flag:'🇩🇯',name:'Djiboutian Franc' },
    { code:'DKK',flag:'🇩🇰',name:'Danish Krone' },
    { code:'DOP',flag:'🇩🇴',name:'Dominican Peso' },
    { code:'DZD',flag:'🇩🇿',name:'Algerian Dinar' },
    { code:'EGP',flag:'🇪🇬',name:'Egyptian Pound' },
    { code:'ERN',flag:'🇪🇷',name:'Eritrean Nakfa' },
    { code:'ETB',flag:'🇪🇹',name:'Ethiopian Birr' },
    { code:'EUR',flag:'🇪🇺',name:'Euro' },
    { code:'FJD',flag:'🇫🇯',name:'Fijian Dollar' },
    { code:'FKP',flag:'🇫🇰',name:'Falkland Is. Pound' },
    { code:'GBP',flag:'🇬🇧',name:'British Pound' },
    { code:'GEL',flag:'🇬🇪',name:'Georgian Lari' },
    { code:'GHS',flag:'🇬🇭',name:'Ghanaian Cedi' },
    { code:'GIP',flag:'🇬🇮',name:'Gibraltar Pound' },
    { code:'GMD',flag:'🇬🇲',name:'Gambian Dalasi' },
    { code:'GNF',flag:'🇬🇳',name:'Guinean Franc' },
    { code:'GTQ',flag:'🇬🇹',name:'Guatemalan Quetzal' },
    { code:'GYD',flag:'🇬🇾',name:'Guyanese Dollar' },
    { code:'HKD',flag:'🇭🇰',name:'Hong Kong Dollar' },
    { code:'HNL',flag:'🇭🇳',name:'Honduran Lempira' },
    { code:'HRK',flag:'🇭🇷',name:'Croatian Kuna' },
    { code:'HTG',flag:'🇭🇹',name:'Haitian Gourde' },
    { code:'HUF',flag:'🇭🇺',name:'Hungarian Forint' },
    { code:'IDR',flag:'🇮🇩',name:'Indonesian Rupiah' },
    { code:'ILS',flag:'🇮🇱',name:'Israeli Shekel' },
    { code:'INR',flag:'🇮🇳',name:'Indian Rupee' },
    { code:'IQD',flag:'🇮🇶',name:'Iraqi Dinar' },
    { code:'IRR',flag:'🇮🇷',name:'Iranian Rial' },
    { code:'ISK',flag:'🇮🇸',name:'Icelandic Króna' },
    { code:'JMD',flag:'🇯🇲',name:'Jamaican Dollar' },
    { code:'JOD',flag:'🇯🇴',name:'Jordanian Dinar' },
    { code:'JPY',flag:'🇯🇵',name:'Japanese Yen' },
    { code:'KES',flag:'🇰🇪',name:'Kenyan Shilling' },
    { code:'KGS',flag:'🇰🇬',name:'Kyrgyzstani Som' },
    { code:'KHR',flag:'🇰🇭',name:'Cambodian Riel' },
    { code:'KMF',flag:'🇰🇲',name:'Comorian Franc' },
    { code:'KPW',flag:'🇰🇵',name:'North Korean Won' },
    { code:'KRW',flag:'🇰🇷',name:'South Korean Won' },
    { code:'KWD',flag:'🇰🇼',name:'Kuwaiti Dinar' },
    { code:'KYD',flag:'🇰🇾',name:'Cayman Islands Dollar' },
    { code:'KZT',flag:'🇰🇿',name:'Kazakhstani Tenge' },
    { code:'LAK',flag:'🇱🇦',name:'Lao Kip' },
    { code:'LBP',flag:'🇱🇧',name:'Lebanese Pound' },
    { code:'LKR',flag:'🇱🇰',name:'Sri Lankan Rupee' },
    { code:'LRD',flag:'🇱🇷',name:'Liberian Dollar' },
    { code:'LSL',flag:'🇱🇸',name:'Lesotho Loti' },
    { code:'LYD',flag:'🇱🇾',name:'Libyan Dinar' },
    { code:'MAD',flag:'🇲🇦',name:'Moroccan Dirham' },
    { code:'MDL',flag:'🇲🇩',name:'Moldovan Leu' },
    { code:'MGA',flag:'🇲🇬',name:'Malagasy Ariary' },
    { code:'MKD',flag:'🇲🇰',name:'Macedonian Denar' },
    { code:'MMK',flag:'🇲🇲',name:'Myanmar Kyat' },
    { code:'MNT',flag:'🇲🇳',name:'Mongolian Tögrög' },
    { code:'MOP',flag:'🇲🇴',name:'Macanese Pataca' },
    { code:'MRU',flag:'🇲🇷',name:'Mauritanian Ouguiya' },
    { code:'MUR',flag:'🇲🇺',name:'Mauritian Rupee' },
    { code:'MVR',flag:'🇲🇻',name:'Maldivian Rufiyaa' },
    { code:'MWK',flag:'🇲🇼',name:'Malawian Kwacha' },
    { code:'MXN',flag:'🇲🇽',name:'Mexican Peso' },
    { code:'MYR',flag:'🇲🇾',name:'Malaysian Ringgit' },
    { code:'MZN',flag:'🇲🇿',name:'Mozambican Metical' },
    { code:'NAD',flag:'🇳🇦',name:'Namibian Dollar' },
    { code:'NGN',flag:'🇳🇬',name:'Nigerian Naira' },
    { code:'NIO',flag:'🇳🇮',name:'Nicaraguan Córdoba' },
    { code:'NOK',flag:'🇳🇴',name:'Norwegian Krone' },
    { code:'NPR',flag:'🇳🇵',name:'Nepalese Rupee' },
    { code:'NZD',flag:'🇳🇿',name:'New Zealand Dollar' },
    { code:'OMR',flag:'🇴🇲',name:'Omani Rial' },
    { code:'PAB',flag:'🇵🇦',name:'Panamanian Balboa' },
    { code:'PEN',flag:'🇵🇪',name:'Peruvian Sol' },
    { code:'PGK',flag:'🇵🇬',name:'Papua New Guinean Kina' },
    { code:'PHP',flag:'🇵🇭',name:'Philippine Peso' },
    { code:'PKR',flag:'🇵🇰',name:'Pakistani Rupee' },
    { code:'PLN',flag:'🇵🇱',name:'Polish Złoty' },
    { code:'PYG',flag:'🇵🇾',name:'Paraguayan Guaraní' },
    { code:'QAR',flag:'🇶🇦',name:'Qatari Riyal' },
    { code:'RON',flag:'🇷🇴',name:'Romanian Leu' },
    { code:'RSD',flag:'🇷🇸',name:'Serbian Dinar' },
    { code:'RUB',flag:'🇷🇺',name:'Russian Ruble' },
    { code:'RWF',flag:'🇷🇼',name:'Rwandan Franc' },
    { code:'SAR',flag:'🇸🇦',name:'Saudi Riyal' },
    { code:'SBD',flag:'🇸🇧',name:'Solomon Islands Dollar' },
    { code:'SCR',flag:'🇸🇨',name:'Seychellois Rupee' },
    { code:'SDG',flag:'🇸🇩',name:'Sudanese Pound' },
    { code:'SEK',flag:'🇸🇪',name:'Swedish Krona' },
    { code:'SGD',flag:'🇸🇬',name:'Singapore Dollar' },
    { code:'SHP',flag:'🇸🇭',name:'Saint Helena Pound' },
    { code:'SLL',flag:'🇸🇱',name:'Sierra Leonean Leone' },
    { code:'SOS',flag:'🇸🇴',name:'Somali Shilling' },
    { code:'SRD',flag:'🇸🇷',name:'Surinamese Dollar' },
    { code:'STN',flag:'🇸🇹',name:'São Tomé Dobra' },
    { code:'SVC',flag:'🇸🇻',name:'Salvadoran Colón' },
    { code:'SYP',flag:'🇸🇾',name:'Syrian Pound' },
    { code:'SZL',flag:'🇸🇿',name:'Swazi Lilangeni' },
    { code:'THB',flag:'🇹🇭',name:'Thai Baht' },
    { code:'TJS',flag:'🇹🇯',name:'Tajikistani Somoni' },
    { code:'TMT',flag:'🇹🇲',name:'Turkmenistani Manat' },
    { code:'TND',flag:'🇹🇳',name:'Tunisian Dinar' },
    { code:'TOP',flag:'🇹🇴',name:'Tongan Paʻanga' },
    { code:'TRY',flag:'🇹🇷',name:'Turkish Lira' },
    { code:'TTD',flag:'🇹🇹',name:'Trinidad & Tobago Dollar' },
    { code:'TWD',flag:'🇹🇼',name:'New Taiwan Dollar' },
    { code:'TZS',flag:'🇹🇿',name:'Tanzanian Shilling' },
    { code:'UAH',flag:'🇺🇦',name:'Ukrainian Hryvnia' },
    { code:'UGX',flag:'🇺🇬',name:'Ugandan Shilling' },
    { code:'USD',flag:'🇺🇸',name:'US Dollar' },
    { code:'UYU',flag:'🇺🇾',name:'Uruguayan Peso' },
    { code:'UZS',flag:'🇺🇿',name:'Uzbekistani Som' },
    { code:'VES',flag:'🇻🇪',name:'Venezuelan Bolívar' },
    { code:'VND',flag:'🇻🇳',name:'Vietnamese Dong' },
    { code:'VUV',flag:'🇻🇺',name:'Vanuatu Vatu' },
    { code:'WST',flag:'🇼🇸',name:'Samoan Tala' },
    { code:'XAF',flag:'🌍',name:'Central African CFA' },
    { code:'XCD',flag:'🌎',name:'East Caribbean Dollar' },
    { code:'XOF',flag:'🌍',name:'West African CFA' },
    { code:'XPF',flag:'🌏',name:'CFP Franc' },
    { code:'YER',flag:'🇾🇪',name:'Yemeni Rial' },
    { code:'ZAR',flag:'🇿🇦',name:'South African Rand' },
    { code:'ZMW',flag:'🇿🇲',name:'Zambian Kwacha' },
    { code:'ZWL',flag:'🇿🇼',name:'Zimbabwean Dollar' },
    { code:'SLE',flag:'🇸🇱',name:'Sierra Leonean Leone' },
    { code:'SSP',flag:'🇸🇸',name:'South Sudanese Pound' },
    { code:'ZWG',flag:'🇿🇼',name:'Zimbabwe Gold' },
];

// ============================================================
// TRAVEL MODE — SUPPORTED CURRENCIES
// ============================================================
// A-Z sorted list (by code) for the Settings currency picker
const ALL_CURRENCIES_SORTED = [...ALL_CURRENCIES].sort((a, b) => a.code.localeCompare(b.code));

const TRIP_CURRENCIES = ALL_CURRENCIES.filter(c =>
    ['USD','EUR','GBP','THB','SGD','MYR','AED','JPY','AUD','INR','LKR','IDR','KRW','CNY','HKD','SAR','QAR','TRY','CAD','CHF','NZD','HUF','PHP','PKR','BDT','NGN','EGP','KWD','OMR','BHD'].includes(c.code)
);

// ============================================================
// ============================================================
// SECURITY CORE — PIN hashing (PBKDF2), AES-GCM local encryption,
// brute-force lockout bookkeeping, and the WebAuthn-PRF biometric
// key-release helper. Nothing produced here is ever written into
// appData, so nothing here can ever reach Firestore / cloud sync.
// It lives in two localStorage keys only:
//   'aloneMgtProSecurity' — PIN hash + salt + lockout state (not secret)
//   'aloneMgtProV6'       — the AES-GCM encrypted app-data blob
// ============================================================
window.SecurityCore = (() => {
    const SEC_KEY = 'aloneMgtProSecurity';
    const DATA_KEY = 'aloneMgtProV6';
    const PBKDF2_ITER = 200000;
    const LOCK_STAGES = [30, 60, 300, 900]; // seconds: 30s → 1m → 5m → 15m (then stays at 15m)
    const MAX_ATTEMPTS = 5;

    function b64(bytes) { let s = ''; const a = new Uint8Array(bytes); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
    function unb64(str) { const bin = atob(str); const arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i); return arr; }
    function randomBytes(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
    async function sha256(bytes) { return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)); }
    function concatBytes(...arrs) { const len = arrs.reduce((s, a) => s + a.length, 0); const out = new Uint8Array(len); let o = 0; arrs.forEach(a => { out.set(a, o); o += a.length; }); return out; }
    function utf8(str) { return new TextEncoder().encode(str); }

    async function pbkdf2Bits(pin, saltBytes, iterations) {
        const keyMaterial = await crypto.subtle.importKey('raw', utf8(pin), 'PBKDF2', false, ['deriveBits']);
        const bits = await crypto.subtle.deriveBits(
            { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
            keyMaterial, 256
        );
        return new Uint8Array(bits);
    }

    // One PBKDF2 run (200k+ iterations) → split via SHA-256 into a stored
    // verifier (for PIN-correct checks) and an AES-GCM key (encryption/
    // decryption only — never stored anywhere, only ever a CryptoKey in memory).
    async function derive(pin, saltBytes, iterations) {
        const master = await pbkdf2Bits(pin, saltBytes, iterations);
        const verifierBytes = await sha256(concatBytes(master, utf8('alonemgt-verify-v1')));
        const encBytes = await sha256(concatBytes(master, utf8('alonemgt-enckey-v1')));
        const cryptoKey = await crypto.subtle.importKey('raw', encBytes, 'AES-GCM', false, ['encrypt', 'decrypt']);
        // encBytes is returned too (not just the non-extractable CryptoKey) so the
        // biometric-unlock flow can wrap/unwrap it via a PRF-derived key — see task 4.
        return { verifierB64: b64(verifierBytes), encBytes, cryptoKey };
    }
    async function importAesKey(bytes) {
        return crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['encrypt', 'decrypt']);
    }

    function timingSafeEqualB64(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
        let diff = 0;
        for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return diff === 0;
    }

    function loadRecord() { try { return JSON.parse(localStorage.getItem(SEC_KEY) || 'null'); } catch (e) { return null; } }
    function saveRecord(rec) { try { localStorage.setItem(SEC_KEY, JSON.stringify(rec)); } catch (e) { console.warn('[Security] record save failed:', e); } }

    async function encryptJSON(cryptoKey, obj) {
        const iv = randomBytes(12);
        const plaintext = utf8(JSON.stringify(obj));
        const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, plaintext);
        return { iv: b64(iv), data: b64(cipher) };
    }
    async function decryptJSON(cryptoKey, envelope) {
        const iv = unb64(envelope.iv);
        const cipherBytes = unb64(envelope.data);
        const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, cipherBytes);
        return JSON.parse(new TextDecoder().decode(plainBuf));
    }

    function saveEnvelope(envelope) { try { localStorage.setItem(DATA_KEY, JSON.stringify(envelope)); } catch (e) { console.warn('[Security] encrypted save failed:', e); } }
    function loadEnvelope() { try { const raw = localStorage.getItem(DATA_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }

    // ---- Brute-force lockout bookkeeping (persisted in the plaintext record) ----
    function lockStatus(rec) {
        if (!rec || !rec.lockUntil) return { locked: false, remaining: 0 };
        const remaining = Math.max(0, Math.ceil((rec.lockUntil - Date.now()) / 1000));
        if (remaining <= 0) return { locked: false, remaining: 0 };
        return { locked: true, remaining };
    }
    function registerFailure(rec) {
        rec.attempts = (rec.attempts || 0) + 1;
        if (rec.attempts >= MAX_ATTEMPTS) {
            const stage = Math.min(rec.lockStage || 0, LOCK_STAGES.length - 1);
            const seconds = LOCK_STAGES[stage];
            rec.lockUntil = Date.now() + seconds * 1000;
            rec.lockStage = Math.min((rec.lockStage || 0) + 1, LOCK_STAGES.length - 1);
            rec.attempts = 0;
        }
        return rec;
    }
    function registerSuccess(rec) {
        rec.attempts = 0;
        rec.lockStage = 0;
        rec.lockUntil = null;
        return rec;
    }

    return {
        SEC_KEY, DATA_KEY, PBKDF2_ITER, MAX_ATTEMPTS, LOCK_STAGES,
        b64, unb64, randomBytes, sha256, concatBytes, utf8,
        pbkdf2Bits, derive, importAesKey, timingSafeEqualB64,
        loadRecord, saveRecord, encryptJSON, decryptJSON, saveEnvelope, loadEnvelope,
        lockStatus, registerFailure, registerSuccess
    };
})();

// ============================================================
// IndexedDB helper — receipt images locally store කරන්න (5MB localStorage limit bypass)
// Images are AES-GCM encrypted with the same key derived from the user's
// PIN (see SecurityCore). setKey()/clearKey() are called from the app's
// unlock/lock flow — the key itself is never persisted here.
// ============================================================
window._receiptIDB = (() => {
    let _db = null;
    let _key = null;

    async function getDB() {
        if (_db) return _db;
        return new Promise((resolve, reject) => {
            const req = indexedDB.open('AloneMgtReceipts', 1);
            req.onupgradeneeded = e => {
                e.target.result.createObjectStore('receipts', { keyPath: 'id' });
            };
            req.onsuccess = e => { _db = e.target.result; resolve(_db); };
            req.onerror = e => reject(e);
        });
    }

    async function encryptDataUrl(dataUrl) {
        if (!_key) { console.warn('[IDB] No encryption key set — refusing to store an unencrypted receipt.'); return null; }
        return window.SecurityCore.encryptJSON(_key, { dataUrl });
    }
    async function decryptRecord(rec) {
        if (!rec) return null;
        if (rec.enc) {
            if (!_key) return null; // locked — can't decrypt yet
            try {
                const { dataUrl } = await window.SecurityCore.decryptJSON(_key, rec.enc);
                return dataUrl;
            } catch (e) { console.warn('[IDB] receipt decrypt failed:', e); return null; }
        }
        // Legacy plaintext record from before the security update — only
        // seen once, right before migrateAllToEncrypted() runs.
        return rec.dataUrl || null;
    }

    return {
        setKey(cryptoKey) { _key = cryptoKey; },
        clearKey() { _key = null; },
        async save(id, dataUrl) {
            try {
                const enc = await encryptDataUrl(dataUrl);
                if (!enc) return;
                const db = await getDB();
                await new Promise((res, rej) => {
                    const tx = db.transaction('receipts', 'readwrite');
                    tx.objectStore('receipts').put({ id: String(id), enc });
                    tx.oncomplete = res;
                    tx.onerror = rej;
                });
            } catch (e) { console.warn('[IDB] receipt save failed:', e); }
        },
        async get(id) {
            try {
                const db = await getDB();
                const rec = await new Promise((res, rej) => {
                    const tx = db.transaction('receipts', 'readonly');
                    const req = tx.objectStore('receipts').get(String(id));
                    req.onsuccess = e => res(e.target.result || null);
                    req.onerror = rej;
                });
                return await decryptRecord(rec);
            } catch (e) { return null; }
        },
        async getAll() {
            try {
                const db = await getDB();
                const recs = await new Promise((res, rej) => {
                    const tx = db.transaction('receipts', 'readonly');
                    const req = tx.objectStore('receipts').getAll();
                    req.onsuccess = e => res(e.target.result || []);
                    req.onerror = rej;
                });
                const out = [];
                for (const rec of recs) {
                    const dataUrl = await decryptRecord(rec);
                    if (dataUrl) out.push({ id: rec.id, dataUrl });
                }
                return out;
            } catch (e) { return []; }
        },
        async remove(id) {
            try {
                const db = await getDB();
                await new Promise((res, rej) => {
                    const tx = db.transaction('receipts', 'readwrite');
                    tx.objectStore('receipts').delete(String(id));
                    tx.oncomplete = res;
                    tx.onerror = rej;
                });
            } catch (e) { console.warn('[IDB] receipt delete failed:', e); }
        },
        // One-time migration: re-encrypt any legacy plaintext records found
        // on an existing install. Call this once, right after deriving the
        // new encryption key for the very first time (old → new migration).
        async migrateAllToEncrypted() {
            if (!_key) return;
            try {
                const db = await getDB();
                const recs = await new Promise((res, rej) => {
                    const tx = db.transaction('receipts', 'readonly');
                    const req = tx.objectStore('receipts').getAll();
                    req.onsuccess = e => res(e.target.result || []);
                    req.onerror = rej;
                });
                for (const rec of recs) {
                    if (rec.dataUrl && !rec.enc) {
                        const enc = await encryptDataUrl(rec.dataUrl);
                        if (!enc) continue;
                        const db2 = await getDB();
                        await new Promise((res, rej) => {
                            const tx = db2.transaction('receipts', 'readwrite');
                            tx.objectStore('receipts').put({ id: rec.id, enc });
                            tx.oncomplete = res;
                            tx.onerror = rej;
                        });
                    }
                }
            } catch (e) { console.warn('[IDB] receipt migration failed:', e); }
        }
    };
})();

// VUE APP
// ============================================================
const { createApp } = Vue;
const AppDate = {
  props: { modelValue: { type: String, default: '' }, required: Boolean, clearable: Boolean, size: { type: String, default: 'md' }, min: { type: String, default: '' } },
  emits: ['update:modelValue'],
  data() { return { open: false, vy: 0, vm: 0, sel: '', years: false }; },
  computed: {
    display() { return this.fmt(this.modelValue); },
    headDay() { const [y, m, d] = (this.sel || this.today()).split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString((window.__dateLoc || 'en-GB'), { weekday: 'short', day: 'numeric', month: 'short' }); },
    headYear() { return (this.sel || this.today()).slice(0, 4); },
    monthLabel() { return new Date(this.vy, this.vm, 1).toLocaleDateString((window.__dateLoc || 'en-GB'), { month: 'long', year: 'numeric' }); },
    cells() { const lead = (new Date(this.vy, this.vm, 1).getDay() + 6) % 7, n = new Date(this.vy, this.vm + 1, 0).getDate(), a = []; for (let i = 0; i < lead; i++) a.push(null); for (let d = 1; d <= n; d++) a.push({ d, iso: this.iso(this.vy, this.vm, d) }); return a; },
    yearList() { const c = new Date().getFullYear(), a = []; for (let y = c - 80; y <= c + 20; y++) a.push(y); return a; }
  },
  methods: {
    pad(n) { return String(n).padStart(2, '0'); },
    iso(y, m, d) { return y + '-' + this.pad(m + 1) + '-' + this.pad(d); },
    today() { const n = new Date(); return this.iso(n.getFullYear(), n.getMonth(), n.getDate()); },
    fmt(s) { if (!s) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString((window.__dateLoc || 'en-GB'), { day: '2-digit', month: 'short', year: 'numeric' }); },
    show() { const s = this.modelValue || this.today(); this.sel = this.modelValue; this.vy = +s.slice(0, 4); this.vm = +s.slice(5, 7) - 1; this.years = false; this.open = true; },
    step(n) { let m = this.vm + n, y = this.vy; if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; } this.vm = m; this.vy = y; },
    goToday() { const t = this.today(); this.sel = t; this.vy = +t.slice(0, 4); this.vm = +t.slice(5, 7) - 1; },
    off(c) { return !!this.min && c.iso < this.min; },
    toggleYears() { this.years = !this.years; if (this.years) this.$nextTick(() => { const e = document.getElementById('ampk-cy'); e && e.scrollIntoView({ block: 'center' }); }); },
    ok() { if (this.sel) this.$emit('update:modelValue', this.sel); this.open = false; },
    clr() { this.$emit('update:modelValue', ''); this.open = false; }
  },
  template: `<div class="relative">
<button type="button" @click="show" :class="size==='sm' ? 'px-3 py-2 text-xs' : 'px-3 py-2.5 text-sm'" class="w-full bg-dark border border-slate-700 rounded-xl text-white flex items-center justify-between gap-2 text-left hover:border-primary/60 focus:border-primary focus:outline-none transition">
<span class="truncate" :class="display ? '' : 'text-slate-500'">{{ display || $root.t('select_date') }}</span><i class="fa-regular fa-calendar text-primary text-xs"></i></button>
<input v-if="required" :value="modelValue" required tabindex="-1" aria-hidden="true" class="absolute inset-0 opacity-0 pointer-events-none" @focus="show">
<teleport to="body"><div v-if="open" class="fixed inset-0 z-[95] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm" @click.self="open=false">
<div class="bg-card w-full md:max-w-sm rounded-t-3xl md:rounded-2xl border border-slate-700/60 shadow-2xl overflow-hidden slide-up" style="padding-bottom:env(safe-area-inset-bottom)">
<div class="px-6 pt-5 pb-4 bg-gradient-to-br from-primary/20 to-secondary/10 border-b border-slate-700/50"><p class="text-xs font-semibold text-primary uppercase tracking-wider">{{ headYear }}</p><p class="text-3xl font-extrabold text-white mt-0.5">{{ headDay }}</p></div>
<div class="px-4 pt-3 pb-1">
<div class="flex items-center justify-between mb-2">
<button type="button" @click="step(-1)" class="w-9 h-9 rounded-full text-slate-400 hover:bg-slate-800"><i class="fa-solid fa-chevron-left text-xs"></i></button>
<button type="button" @click="toggleYears" class="text-sm font-bold text-white px-3 py-1.5 rounded-lg hover:bg-slate-800">{{ monthLabel }} <i class="fa-solid text-[10px] ml-1 text-slate-500" :class="years?'fa-chevron-up':'fa-chevron-down'"></i></button>
<button type="button" @click="step(1)" class="w-9 h-9 rounded-full text-slate-400 hover:bg-slate-800"><i class="fa-solid fa-chevron-right text-xs"></i></button></div>
<div v-if="!years"><div class="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-500 mb-1"><span v-for="w in ['M','T','W','T','F','S','S']">{{ w }}</span></div>
<div class="grid grid-cols-7 gap-y-1 min-h-[240px] content-start"><template v-for="(c,i) in cells" :key="i"><span v-if="!c"></span>
<button v-else type="button" :disabled="off(c)" @click="sel=c.iso" class="ampk-day text-white" :class="[sel===c.iso ? 'ampk-on font-bold' : '', c.iso===today() && sel!==c.iso ? 'ampk-today' : '']">{{ c.d }}</button></template></div></div>
<div v-else class="grid grid-cols-4 gap-1 h-[264px] overflow-y-auto"><button v-for="y in yearList" :key="y" type="button" :id="y===vy ? 'ampk-cy' : null" @click="vy=y; years=false" class="py-2.5 rounded-xl text-sm text-white" :class="y===vy ? 'ampk-on font-bold' : 'hover:bg-slate-800'">{{ y }}</button></div></div>
<div class="flex items-center gap-1 px-4 py-3 border-t border-slate-700/50 text-sm font-semibold">
<button type="button" @click="goToday" class="px-3 py-2 rounded-lg text-primary hover:bg-primary/10">{{ $root.t('today_btn') }}</button>
<button v-if="clearable" type="button" @click="clr" class="px-3 py-2 rounded-lg text-danger hover:bg-danger/10">{{ $root.t('clear_btn') }}</button>
<span class="flex-1"></span><button type="button" @click="open=false" class="px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800">{{ $root.t('cancel_btn') }}</button>
<button type="button" @click="ok" class="px-5 py-2 rounded-lg ampk-on">{{ $root.t('set_btn') }}</button></div></div></div></teleport></div>`
};
const AppTime = {
  props: { modelValue: { type: String, default: '' }, required: Boolean, size: { type: String, default: 'md' } },
  emits: ['update:modelValue'],
  data() { return { open: false, mode: 'hour', h12: 12, min: 0, ap: 'AM', drag: false }; },
  computed: {
    display() { if (!this.modelValue) return ''; const [h, m] = this.modelValue.split(':').map(Number); return ((h % 12) || 12) + ':' + this.pad(m) + ' ' + (h >= 12 ? 'PM' : 'AM'); },
    ang() { return (this.mode === 'hour' ? (this.h12 % 12) * 30 : this.min * 6) * Math.PI / 180; },
    hx() { return 120 + 92 * Math.sin(this.ang); },
    hy() { return 120 - 92 * Math.cos(this.ang); },
    nums() { return Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return { v: i, x: 120 + 92 * Math.sin(a), y: 120 - 92 * Math.cos(a), t: this.mode === 'hour' ? (i || 12) : this.pad(i * 5) }; }); }
  },
  methods: {
    pad(n) { return String(n).padStart(2, '0'); },
    load(v) { const d = new Date(); let h = d.getHours(), m = d.getMinutes(); if (v) [h, m] = v.split(':').map(Number); this.h12 = (h % 12) || 12; this.min = m; this.ap = h >= 12 ? 'PM' : 'AM'; },
    show() { this.load(this.modelValue); this.mode = 'hour'; this.open = true; },
    now() { this.load(''); },
    pt(e) { const r = this.$refs.dial.getBoundingClientRect(); let d = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI; if (d < 0) d += 360; if (this.mode === 'hour') { const h = Math.round(d / 30) % 12; this.h12 = h || 12; } else this.min = Math.round(d / 6) % 60; },
    down(e) { this.drag = true; e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); this.pt(e); },
    move(e) { if (this.drag) this.pt(e); },
    up() { if (!this.drag) return; this.drag = false; if (this.mode === 'hour') this.mode = 'minute'; },
    ok() { const h = (this.h12 % 12) + (this.ap === 'PM' ? 12 : 0); this.$emit('update:modelValue', this.pad(h) + ':' + this.pad(this.min)); this.open = false; }
  },
  template: `<div class="relative">
<button type="button" @click="show" :class="size==='sm' ? 'px-3 py-2 text-xs' : 'px-3 py-2.5 text-sm'" class="w-full bg-dark border border-slate-700 rounded-xl text-white flex items-center justify-between gap-2 text-left hover:border-primary/60 focus:border-primary focus:outline-none transition">
<span class="truncate" :class="display ? '' : 'text-slate-500'">{{ display || $root.t('select_time') }}</span><i class="fa-regular fa-clock text-primary text-xs"></i></button>
<input v-if="required" :value="modelValue" required tabindex="-1" aria-hidden="true" class="absolute inset-0 opacity-0 pointer-events-none" @focus="show">
<teleport to="body"><div v-if="open" class="fixed inset-0 z-[95] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm" @click.self="open=false">
<div class="bg-card w-full md:max-w-sm rounded-t-3xl md:rounded-2xl border border-slate-700/60 shadow-2xl overflow-hidden slide-up" style="padding-bottom:env(safe-area-inset-bottom)">
<div class="flex items-center justify-center gap-2 px-6 py-5 bg-gradient-to-br from-primary/20 to-secondary/10 border-b border-slate-700/50">
<button type="button" @click="mode='hour'" class="text-5xl font-extrabold tabular-nums" :class="mode==='hour' ? 'text-primary' : 'text-slate-500'">{{ pad(h12) }}</button>
<span class="text-5xl font-extrabold text-slate-500">:</span>
<button type="button" @click="mode='minute'" class="text-5xl font-extrabold tabular-nums" :class="mode==='minute' ? 'text-primary' : 'text-slate-500'">{{ pad(min) }}</button>
<div class="flex flex-col gap-1 ml-3"><button type="button" v-for="p in ['AM','PM']" :key="p" @click="ap=p" class="px-3 py-1.5 rounded-lg text-xs font-bold" :class="ap===p ? 'ampk-on' : 'bg-slate-800 text-slate-400'">{{ p }}</button></div></div>
<div class="p-5"><svg ref="dial" viewBox="0 0 240 240" class="w-60 h-60 mx-auto select-none" style="touch-action:none" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
<circle cx="120" cy="120" r="118" fill="rgba(148,163,184,0.12)"/><line x1="120" y1="120" :x2="hx" :y2="hy" stroke="#3b82f6" stroke-width="2"/><circle cx="120" cy="120" r="4" fill="#3b82f6"/><circle :cx="hx" :cy="hy" r="21" fill="#3b82f6"/>
<text v-for="n in nums" :key="n.v" :x="n.x" :y="n.y" text-anchor="middle" dominant-baseline="central" font-size="15" fill="currentColor" class="text-slate-300 pointer-events-none">{{ n.t }}</text>
<text :x="hx" :y="hy" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="700" fill="#fff" class="pointer-events-none">{{ mode==='hour' ? h12 : pad(min) }}</text></svg></div>
<div class="flex items-center gap-1 px-4 py-3 border-t border-slate-700/50 text-sm font-semibold">
<button type="button" @click="now" class="px-3 py-2 rounded-lg text-primary hover:bg-primary/10">{{ $root.t('now_btn') }}</button><span class="flex-1"></span>
<button type="button" @click="open=false" class="px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800">{{ $root.t('cancel_btn') }}</button>
<button type="button" @click="ok" class="px-5 py-2 rounded-lg ampk-on">{{ $root.t('set_btn') }}</button></div></div></div></teleport></div>`
};


createApp({
    data() {
        // ── Detect install state synchronously. PBKDF2/AES-GCM are async
        // (Web Crypto), so the actual unlock/decrypt happens later, in
        // attemptLogin()/finishPinSetup() — not here in data(). ──
        let legacySaved = null;
        try {
            const raw = localStorage.getItem('aloneMgtProV5') || localStorage.getItem('aloneMgtProV4') || localStorage.getItem('aloneMgtProV3');
            legacySaved = raw ? JSON.parse(raw) : null;
        } catch(e) {
            console.warn('[Storage] Failed to load legacy saved data:', e);
            legacySaved = null;
        }

        const secRec = window.SecurityCore.loadRecord();
        const hasPinInstall = !!(secRec && !secRec.noPin && window.SecurityCore.loadEnvelope());

        // PIN is OPTIONAL now:
        //  'nopin'              → no PIN set (first install / user never enabled one) — app opens straight away
        //  'unlock'             → user enabled a PIN in Settings — show PIN screen
        //  'migrate_verify_old' → very old install that already had a 4-digit PIN
        let securityMode;
        if (secRec && secRec.noPin) {
            securityMode = 'nopin';
        } else if (hasPinInstall) {
            securityMode = 'unlock';
        } else if (legacySaved && legacySaved.settings?.pinEnabled) {
            securityMode = 'migrate_verify_old';
        } else {
            securityMode = 'nopin';
        }

        // appData starts with safe placeholder defaults. The real data only
        // ever lands here AFTER a successful PIN unlock or migration — it is
        // never read from plaintext storage any more. pin/pinSalt/bioCredentialId
        // are NOT part of appData at all (they live only in the separate
        // 'aloneMgtProSecurity' record), so they can never leak into Firestore
        // via saveToCloud(), and never into a JSON export via exportData().
        const appData = {
            transactions: [], trips: [], savings: [], loans: [], lentMoneys: [],
            subscriptions: [], investments: [],
            categories: [...DEFAULT_CATEGORIES],
            wallets: JSON.parse(JSON.stringify(DEFAULT_WALLETS)),
            settings: {
                currency: 'LKR',
                budget: 50000,
                bioEnabled: false,
                theme: 'dark',
                lang: 'en',
                categoryBudgets: {},
                notifEnabled: false,
                loanDueDay: 1,
                exchangeRates: {},
                lastBackup: null,
                backupReminderOn: true,
                backupReminderDays: 7,
                backupSnoozeUntil: null,
                autoBackup: false,
                emergencyMonths: 6,
                netWorthHistory: []
            }
        };

        return {
            isAuthenticated: false, // becomes true automatically in 'nopin' mode, or after PIN entry in 'unlock' mode
            booting: securityMode === 'nopin', // true while the no-PIN auto-open runs (hides the lock screen flash)
            pinEnabled: securityMode !== 'nopin',
            bioActive: !!(secRec && !secRec.noPin && secRec.bio), // true only if a biometric key-wrap really exists on this device
            showPinSetup: false,
            showPinOff: false,
            pinSetupForm: { newPin: '', confirm: '' },
            pinOffForm: { current: '' },
            securityMode,           // 'nopin' | 'migrate_verify_old' | 'unlock'
            migrationSource: legacySaved, // discarded once migration finishes
            pinStage: securityMode === 'migrate_verify_old' ? 'old' : 'new', // 'old' | 'new' | 'confirm'
            pendingNewPin: '',
            securityBusy: false,
            lockRemaining: (() => { try { return window.SecurityCore.lockStatus(window.SecurityCore.loadRecord()).remaining; } catch (e) { return 0; } })(),
            showForgotPin: false,
            currentSection: 'dashboard',
            drawerOpen: false,
            pinBuffer: '',
            pinError: false,
            isLightMode: appData.settings.theme === 'light',
            appData,

            // Firebase Auth
            firebaseUser: null,
            fbAuthLoading: true, // true until onAuthStateChanged fires
            showFbModal: false,
            fbTab: 'login',
            fbEmail: '',
            fbPassword: '',
            fbShowPass: false,
            fbLoading: false,
            fbError: '',

            // Cloud Sync
            cloudSyncStatus: 'offline', // 'offline' | 'syncing' | 'synced' | 'error'
            cloudSyncMsg: '',
            _firestoreUnsub: null,
            _syncDebounce: null,

            // Toast system
            toasts: [],
            toastColors: { success: 'bg-success', error: 'bg-danger', info: 'bg-primary', warning: 'bg-warning' },
            toastIcons: { success: 'fa-check-circle', error: 'fa-circle-exclamation', info: 'fa-info-circle', warning: 'fa-triangle-exclamation' },

            // Modals
            modals: { csvImport: false, transaction: false, trip: false, saving: false, loan: false, transfer: false, addWallet: false, editTrip: false, editSaving: false, lentMoney: false, pdfOpts: false, subscription: false, subPay: false, pay: false },
            viewingReceiptUrl: null,

            // Transaction form
            editingTransactionId: null,
            txForm: { type: 'expense', date: '', time: '', amount: '', category: DEFAULT_CATEGORIES[0], walletId: '', note: '', linkVal: '', isRecurring: false, receiptImage: null, foreignAmount: '' },

            // Other forms
            tripForm: { name: '', budget: '', currency: '' },
            savingForm: { name: '', target: '' },
            loanForm: { name: '', type: 'Personal Loan', amount: '', rate: '', months: '' },
            transferForm: { fromWalletId: '', toWalletId: '', amount: '', note: '' },
            pinForm: { current: '', newPin: '', confirm: '' },
            walletForm: { name: '', type: 'Cash', color: '#10b981', icon: 'fa-money-bill-wave' },
            editingWalletId: null,
            editingLoanId: null,
            editingLentId: null,
            historyOpen: {},
            payForm: { kind: '', id: null, name: '', amount: '', date: '', time: '', note: '', remaining: 0, defaultAmount: 0 },
            editTripForm: { id: null, name: '', budget: '', currency: '' },
            editSavingForm: { id: null, name: '', target: '' },
            walletIcons: ['fa-money-bill-wave','fa-building-columns','fa-mobile-screen','fa-credit-card','fa-piggy-bank','fa-coins','fa-briefcase','fa-wallet','fa-landmark','fa-sack-dollar','fa-hand-holding-dollar','fa-chart-line'],

            // Notification state
            notifPermission: ('Notification' in window) ? Notification.permission : 'denied',

            // Filters
            searchTx: '',
            filterStart: '',
            filterEnd: '',
            reportRange: 'this_month',
            pdfOpts: { type: 'both', range: 'this_month', from: '', to: '', walletId: '', charts: true, categories: true, details: true, transfers: false, order: 'new' },
            pdfBusy: false,
            exportBusy: false,
            restoreBusy: false,
            reportWalletFilter: '',

            // Advanced transaction filters
            filterCategory: '', filterWallet: '', filterType: '', filterMin: '', filterMax: '', showMoreFilters: false,

            // Net worth chart range (months)
            nwRange: 6,

            // CSV bank-statement import
            csv: { fileName: '', all: [], hasHeader: true, dateFmt: 'dmy', mode: 'amount', invert: false, walletId: '',
                   map: { date: '', desc: '', amount: '', debit: '', credit: '', type: '' }, over: {} },
            reportIncome: 0,
            reportExpense: 0,

            // Lent Money form
            lentForm: { name: '', amount: '', date: '', note: '', dueOn: false, dueDate: '', interestOn: false, interestRate: '', interestMode: 'month' },

            // Subscription form
            subForm: { name: '', amount: '', billingCycle: 'monthly', dueDay: 1, dueMonth: 1, category: 'Entertainment', walletId: '', note: '', color: '#8b5cf6', icon: 'fa-tv' },
            editingSubId: null,

            // Charts
            pieChart: null, barChart: null, lineChart: null,

            // Travel mode
            TRIP_CURRENCIES,
            ALL_CURRENCIES,
            ALL_CURRENCIES_SORTED,
            travelRateInput: {},

            // Live Currency Converter
            fxRates: {},          // { 'EUR': 0.92, 'LKR': 310, ... } — base=USD
            fxLastFetched: null,
            fxLoading: false,
            fxError: '',
            cvFrom: 'USD',
            cvTo: 'LKR',
            cvAmount: '1',
            cvWalletCurrency: '',  // show all wallets in this currency
            cvSearch: '',

            // Nav items
            navItems: [
                { id: 'dashboard', key: 'nav_dashboard', icon: 'fa-solid fa-house' },
                { id: 'wallet', key: 'nav_wallet', icon: 'fa-solid fa-wallet' },
                { id: 'wallets', key: 'my_wallets', icon: 'fa-solid fa-building-columns' },
                { id: 'loans', key: 'nav_loans', icon: 'fa-solid fa-credit-card' },
                { id: 'subscriptions', key: 'nav_subscriptions', icon: 'fa-solid fa-repeat' },
                { id: 'trips', key: 'nav_trips', icon: 'fa-solid fa-plane-departure' },
                { id: 'savings', key: 'nav_savings', icon: 'fa-solid fa-piggy-bank' },
                { id: 'reports', key: 'nav_reports', icon: 'fa-solid fa-chart-pie' },
                { id: 'investments', key: 'nav_investments', icon: 'fa-solid fa-chart-line' },
                { id: 'converter', key: 'nav_converter', icon: 'fa-solid fa-coins' },
            ],
            bottomNavItems: [
                { id: 'dashboard', icon: 'fa-house', label: 'Home' },
                { id: 'wallet', icon: 'fa-wallet', label: 'Wallet' },
                { id: 'loans', icon: 'fa-credit-card', label: 'Loans' },
                { id: 'investments', icon: 'fa-chart-line', label: 'Invest' },
                { id: 'savings', icon: 'fa-piggy-bank', label: 'Savings' },
                { id: 'reports', icon: 'fa-chart-pie', label: 'Reports' },
            ],

            // Subscription pay form
            subPayForm: { subId: null, date: '', time: '' },

            // ── Investment Portfolio ──
            invModalOpen: false,
            invUpdateModalOpen: false,
            editingInvId: null,
            invForm: { name: '', type: 'Stocks', investedAmount: '', currentValue: '', date: new Date().toISOString().slice(0,10), notes: '', ticker: '', quantity: '', buyPricePerUnit: '', goldWeightUnit: 'g', goldCarat: '22K', fdInterestRate: '', fdCompoundFreq: 'monthly', fdMaturityDate: '', goldBuyPriceIsLocal: false },
            invUpdateForm: { invId: null, value: '', month: new Date().toISOString().slice(0,7) },
            invChartView: 'all',
            invChartInstance: null,
            liveMarketData: {},
            liveFetching: {},
            goldTracker: { weight: 10, unit: 'g', carat: '24K', pricePerGram: 0, priceUSD: 0, lastUpdated: null, fetching: false, buyPrice: '', historyRange: '7d', historyData: [], showLocal: false, historyIsReal: false },
        };
    },

    watch: {
        'appData.settings.lang': {
            immediate: true,
            handler(v) { this.applyLangDir(v); }
        },
        currentSection(newVal) {
            if (newVal === 'dashboard') this.$nextTick(() => this.renderNWChart());
            if (newVal === 'investments') {
                this.$nextTick(() => {
                    this.renderInvChart();
                    this.renderInvMiniCharts();
                });
            }
        }
    },

    computed: {
        totalIncome() {
            return this.appData.transactions.filter(tx => tx.type === 'income' && !tx.isTransfer).reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },
        totalExpense() {
            return this.appData.transactions.filter(tx => tx.type === 'expense' && !tx.isTransfer).reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },
        totalBalance() {
            return this.totalIncome - this.totalExpense;
        },
        monthExpense() {
            const now = new Date();
            return this.appData.transactions.reduce((acc, tx) => {
                const d = new Date(tx.date);
                if (tx.type === 'expense' && !tx.isTransfer && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear())
                    return acc + parseFloat(tx.amount);
                return acc;
            }, 0);
        },
        budgetPct() {
            const b = this.appData.settings.budget || 0;
            return b > 0 ? (this.monthExpense / b) * 100 : 0;
        },
        budgetPctClass() {
            return this.budgetPct > 90 ? 'bg-danger' : this.budgetPct > 70 ? 'bg-warning' : 'bg-primary';
        },
        recentTransactions() {
            return [...this.appData.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);
        },
        filteredTransactions() {
            const q = this.searchTx.toLowerCase();
            const min = parseFloat(this.filterMin), max = parseFloat(this.filterMax);
            return [...this.appData.transactions]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .filter(tx => {
                    const matchQ = !q || (tx.note || '').toLowerCase().includes(q) || (tx.category || '').toLowerCase().includes(q) || this.walletName(tx.walletId).toLowerCase().includes(q);
                    const tDate = new Date(tx.date).setHours(0,0,0,0);
                    let matchDate = true;
                    if (this.filterStart) { const sd = new Date(this.filterStart).setHours(0,0,0,0); if (tDate < sd) matchDate = false; }
                    if (this.filterEnd) { const ed = new Date(this.filterEnd).setHours(0,0,0,0); if (tDate > ed) matchDate = false; }
                    const matchCat = !this.filterCategory || tx.category === this.filterCategory;
                    const matchWallet = !this.filterWallet || (this.filterWallet === 'none' ? !tx.walletId : String(tx.walletId) === String(this.filterWallet));
                    const matchType = !this.filterType || (this.filterType === 'transfer' ? !!tx.isTransfer : (!tx.isTransfer && tx.type === this.filterType));
                    const amt = parseFloat(tx.amount) || 0;
                    const matchAmt = (isNaN(min) || amt >= min) && (isNaN(max) || amt <= max);
                    return matchQ && matchDate && matchCat && matchWallet && matchType && matchAmt;
                });
        },
        filteredTotals() {
            const r = { count: this.filteredTransactions.length, income: 0, expense: 0 };
            this.filteredTransactions.forEach(tx => {
                if (tx.isTransfer) return;
                const a = parseFloat(tx.amount) || 0;
                if (tx.type === 'income') r.income += a; else r.expense += a;
            });
            r.net = r.income - r.expense;
            return r;
        },
        activeFilterCount() {
            return [this.filterCategory, this.filterWallet, this.filterType, this.filterMin, this.filterMax, this.filterStart, this.filterEnd].filter(v => v !== '' && v != null).length;
        },
        filterCategoryOptions() {
            const set = new Set(this.appData.categories);
            this.appData.transactions.forEach(tx => { if (tx.category) set.add(tx.category); });
            return [...set].sort();
        },
        totalDebt() {
            return this.appData.loans.reduce((acc, loan) => {
                const rem = (loan.monthlyInstallment * loan.months) - (loan.paidAmount || 0);
                return acc + Math.max(rem, 0);
            }, 0);
        },
        totalMonthlyInstallment() {
            return this.appData.loans.reduce((acc, loan) => {
                if (!this.isLoanPaid(loan)) return acc + loan.monthlyInstallment;
                return acc;
            }, 0);
        },
        expenseCategories() {
            return this.appData.categories.filter(c => c !== 'Salary');
        },
        categoriesWithBudget() {
            const now = new Date();
            return Object.keys(this.appData.settings.categoryBudgets)
                .filter(cat => (this.appData.settings.categoryBudgets[cat] || 0) > 0)
                .map(cat => {
                    const budget = parseFloat(this.appData.settings.categoryBudgets[cat]) || 0;
                    const spent = this.appData.transactions.filter(tx => {
                        const d = new Date(tx.date);
                        return tx.type === 'expense' && tx.category === cat &&
                               d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                    }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
                    return { name: cat, budget, spent, pct: budget > 0 ? (spent / budget) * 100 : 0 };
                });
        },
        lentPreview() {
            const f = this.lentForm, P = parseFloat(f.amount) || 0;
            if (!f.interestOn || P <= 0) return null;
            const i = this.lentInterest({ amount: P, date: f.date || new Date().toISOString().slice(0, 10), interestOn: true, interestRate: f.interestRate, interestMode: f.interestMode, dueOn: f.dueOn, dueDate: f.dueDate, paid: false });
            return { interest: i, total: P + i };
        },
        totalLentGiven() {
            return (this.appData.lentMoneys || []).reduce((a, l) => a + parseFloat(l.amount || 0), 0);
        },
        totalLentReceived() {
            return (this.appData.lentMoneys || []).reduce((a, l) => a + this.lentPaidAmount(l), 0);
        },
        totalLentActive() {
            if (!this.appData.lentMoneys) return 0;
            return this.appData.lentMoneys.reduce((a, l) => a + this.lentRemaining(l), 0);
        },

        // ══ NEW: Net Worth ══
        netWorthAssets() {
            const wallets = this.appData.wallets.reduce((a, w) => a + Math.max(this.walletBalance(w.id), 0), 0);
            const savings = this.appData.savings.reduce((a, s) => a + parseFloat(s.saved || 0), 0);
            const investments = this.totalCurrentValue;
            const lent = this.totalLentActive;
            return wallets + savings + investments + lent;
        },
        netWorthLiabilities() { return this.totalDebt; },
        netWorth() { return this.netWorthAssets - this.netWorthLiabilities; },

        // ══ Emergency fund ══
        avgMonthlyExpense() {
            const now = new Date();
            const sums = [];
            for (let i = 1; i <= 3; i++) {
                const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const sum = this.appData.transactions.filter(tx => {
                    const td = new Date(tx.date);
                    return tx.type === 'expense' && !tx.isTransfer && td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
                }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
                if (sum > 0) sums.push(sum);
            }
            if (sums.length) return sums.reduce((a, b) => a + b, 0) / sums.length;
            return this.monthExpense; // not enough history yet — fall back to this month
        },
        emergencyFundAmount() { return Math.max(this.totalBalance, 0); },
        emergencyTarget() { return parseInt(this.appData.settings.emergencyMonths) || 6; },
        emergencyMonthsCovered() {
            return this.avgMonthlyExpense > 0 ? this.emergencyFundAmount / this.avgMonthlyExpense : null;
        },
        emergencyPct() {
            if (this.emergencyMonthsCovered === null) return 0;
            return Math.min(100, (this.emergencyMonthsCovered / this.emergencyTarget) * 100);
        },
        emergencyShortfall() {
            return Math.max(this.avgMonthlyExpense * this.emergencyTarget - this.emergencyFundAmount, 0);
        },
        emergencyLevel() {
            const m = this.emergencyMonthsCovered;
            if (m === null) return { label: 'No data', cls: 'text-slate-400', bar: 'bg-slate-600' };
            if (m >= this.emergencyTarget) return { label: 'Fully funded', cls: 'text-success', bar: 'bg-success' };
            if (m >= 3) return { label: 'Building', cls: 'text-warning', bar: 'bg-warning' };
            if (m >= 1) return { label: 'Low', cls: 'text-orange-400', bar: 'bg-orange-400' };
            return { label: 'Critical', cls: 'text-danger', bar: 'bg-danger' };
        },

        // ══ Net worth trend ══
        nwChartData() {
            const now = new Date(), pad = n => String(n).padStart(2, '0');
            const hist = {};
            (this.appData.settings.netWorthHistory || []).forEach(h => { hist[h.month] = h.value; });
            const labels = [], nw = [], cash = [];
            for (let i = this.nwRange - 1; i >= 0; i--) {
                const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
                const endOfMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
                const bal = this.appData.transactions.reduce((a, tx) => {
                    if (tx.isTransfer || new Date(tx.date) > endOfMonth) return a;
                    return a + (tx.type === 'income' ? 1 : -1) * parseFloat(tx.amount);
                }, 0);
                labels.push(d.toLocaleDateString((window.__dateLoc || 'en-GB'), { month: 'short', year: '2-digit' }));
                nw.push(key in hist ? hist[key] : null);
                cash.push(Math.round(bal * 100) / 100);
            }
            return { labels, nw, cash };
        },
        nwSnapshotCount() { return (this.appData.settings.netWorthHistory || []).length; },
        nwChange() {
            const h = this.appData.settings.netWorthHistory || [];
            if (h.length < 2) return null;
            const cur = h[h.length - 1], prev = h[h.length - 2];
            const diff = cur.value - prev.value;
            return { diff, pct: prev.value !== 0 ? (diff / Math.abs(prev.value)) * 100 : null, since: prev.month };
        },

        // ══ Backup reminder ══
        backupDaysAgo() {
            const lb = this.appData.settings.lastBackup;
            if (!lb) return null;
            return Math.max(0, Math.floor((Date.now() - new Date(lb).getTime()) / 86400000));
        },
        backupDue() {
            const st = this.appData.settings;
            if (st.backupReminderOn === false) return false;
            if (!this.appData.transactions.length && !this.appData.loans.length && !this.appData.investments.length) return false;
            if (st.backupSnoozeUntil && Date.now() < new Date(st.backupSnoozeUntil).getTime()) return false;
            if (this.backupDaysAgo === null) return true;
            return this.backupDaysAgo >= (parseInt(st.backupReminderDays) || 7);
        },

        // ══ CSV import ══
        csvRowsData() { return this.csv.hasHeader ? this.csv.all.slice(1) : this.csv.all; },
        csvCols() {
            if (!this.csv.all.length) return [];
            const width = Math.max(...this.csv.all.slice(0, 50).map(r => r.length));
            return Array.from({ length: width }, (_, i) => {
                const h = this.csv.hasHeader ? String(this.csv.all[0][i] ?? '').trim() : '';
                return { i, label: `${i + 1}. ${h || 'Column ' + (i + 1)}` };
            });
        },
        csvItems() {
            const c = this.csv;
            if (!c.all.length) return [];
            const ci = v => (v === '' || v == null) ? -1 : parseInt(v);
            const iD = ci(c.map.date), iN = ci(c.map.desc), iA = ci(c.map.amount), iDb = ci(c.map.debit), iCr = ci(c.map.credit), iT = ci(c.map.type);
            const existing = new Map();
            this.appData.transactions.forEach(tx => {
                if (tx.isTransfer) return;
                const k = this.csvKey(tx.date, tx.type, tx.amount);
                existing.set(k, (existing.get(k) || 0) + 1);
            });
            return this.csvRowsData.map((r, idx) => {
                const cell = i => i >= 0 ? (r[i] ?? '') : '';
                const date = this.csvParseDate(cell(iD), c.dateFmt);
                let amount = null, type = 'expense';
                if (c.mode === 'split') {
                    const d = this.csvNum(cell(iDb)), cr = this.csvNum(cell(iCr));
                    if (d && Math.abs(d) > 0) { amount = Math.abs(d); type = 'expense'; }
                    else if (cr && Math.abs(cr) > 0) { amount = Math.abs(cr); type = 'income'; }
                } else {
                    const a = this.csvNum(cell(iA));
                    if (a !== null && a !== 0) {
                        amount = Math.abs(a); type = a < 0 ? 'expense' : 'income';
                        const tv = String(cell(iT)).toLowerCase();
                        if (iT >= 0 && tv) {
                            if (/debit|\bdr\b|withdraw|expense|\bout\b/.test(tv)) type = 'expense';
                            else if (/credit|\bcr\b|deposit|income|\bin\b/.test(tv)) type = 'income';
                        }
                        if (c.invert) type = type === 'expense' ? 'income' : 'expense';
                    }
                }
                const note = String(cell(iN)).trim().replace(/\s+/g, ' ');
                const valid = !!date && amount !== null;
                const o = c.over[idx] || {};
                const category = o.category || this.csvGuessCat(note, type);
                let dup = false;
                if (valid) {
                    const k = this.csvKey(date, type, amount);
                    const n = existing.get(k) || 0;
                    if (n > 0) { dup = true; existing.set(k, n - 1); }
                }
                const include = valid && (o.include !== undefined ? o.include : !dup);
                return { idx, date, amount, type, note, category, valid, dup, include };
            });
        },
        csvStats() {
            const it = this.csvItems;
            return {
                ready: it.filter(i => i.include).length,
                dup: it.filter(i => i.dup).length,
                invalid: it.filter(i => !i.valid).length,
                inc: it.filter(i => i.include && i.type === 'income').reduce((a, i) => a + i.amount, 0),
                exp: it.filter(i => i.include && i.type === 'expense').reduce((a, i) => a + i.amount, 0),
            };
        },

        // ══ NEW: Financial Health Score (0-100) ══
        healthScore() {
            let score = 50;
            // Savings rate bonus
            if (this.monthIncome > 0) {
                const rate = (this.monthIncome - this.monthExpense) / this.monthIncome;
                if (rate >= 0.3) score += 25;
                else if (rate >= 0.2) score += 18;
                else if (rate >= 0.1) score += 10;
                else if (rate < 0) score -= 20;
            }
            // Budget adherence
            if (this.budgetPct <= 60) score += 15;
            else if (this.budgetPct <= 80) score += 8;
            else if (this.budgetPct <= 100) score -= 5;
            else score -= 20;
            // Has active savings goals
            if (this.appData.savings.some(s => parseFloat(s.saved || 0) > 0)) score += 8;
            // No debt = bonus
            if (this.totalDebt === 0) score += 7;
            else if (this.totalDebt > this.netWorthAssets * 0.5) score -= 10;
            // Emergency fund coverage
            if (this.avgMonthlyExpense > 0) {
                const m = this.emergencyMonthsCovered || 0;
                if (m >= 6) score += 8;
                else if (m >= 3) score += 4;
                else if (m < 1) score -= 5;
            }
            return Math.max(0, Math.min(100, Math.round(score)));
        },

        // ══ NEW: Monthly income ══
        monthIncome() {
            const now = new Date();
            return this.appData.transactions.filter(tx => {
                const d = new Date(tx.date);
                return tx.type === 'income' && !tx.isTransfer && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },

        // ══ NEW: Savings Rate ══
        savingsRate() {
            if (this.monthIncome <= 0) return 0;
            return Math.max(0, ((this.monthIncome - this.monthExpense) / this.monthIncome) * 100);
        },

        // ══ NEW: Top Expense Category ══
        topExpenseCategory() {
            const now = new Date();
            const cats = {};
            this.appData.transactions.filter(tx => {
                const d = new Date(tx.date);
                return tx.type === 'expense' && !tx.isTransfer && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            }).forEach(tx => { cats[tx.category] = (cats[tx.category] || 0) + parseFloat(tx.amount); });
            const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
            return sorted.length > 0 ? { name: sorted[0][0], amount: sorted[0][1] } : null;
        },

        // ══ NEW: Last Month Expense ══
        lastMonthExpense() {
            const now = new Date();
            const lm = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
            const ly = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
            return this.appData.transactions.filter(tx => {
                const d = new Date(tx.date);
                return tx.type === 'expense' && !tx.isTransfer && d.getMonth() === lm && d.getFullYear() === ly;
            }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },

        // ══ NEW: Expense Change % ══
        expenseChangePct() {
            if (this.lastMonthExpense === 0) return null;
            return ((this.monthExpense - this.lastMonthExpense) / this.lastMonthExpense) * 100;
        },

        // ══ NEW: Last 7 Days Spending ══
        spending7Days() {
            const result = [];
            const now = new Date();
            for (let i = 6; i >= 0; i--) {
                const d = new Date(now);
                d.setDate(now.getDate() - i);
                const dayStr = d.toISOString().slice(0, 10);
                const total = this.appData.transactions.filter(tx =>
                    tx.type === 'expense' && !tx.isTransfer && tx.date.slice(0, 10) === dayStr
                ).reduce((a, tx) => a + parseFloat(tx.amount), 0);
                result.push({ day: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()], amount: total });
            }
            return result;
        },
        spend7Max() {
            return Math.max(...this.spending7Days.map(d => d.amount), 1);
        },


        totalInvested() {
            return (this.appData.investments || []).reduce((a, inv) => a + parseFloat(inv.investedAmount || 0), 0);
        },
        totalCurrentValue() {
            return (this.appData.investments || []).reduce((a, inv) => a + parseFloat(inv.currentValue || 0), 0);
        },
        totalGainLoss() {
            return this.totalCurrentValue - this.totalInvested;
        },
        totalMonthlySubscriptions() {
            if (!this.appData.subscriptions) return 0;
            return this.appData.subscriptions.filter(s => !s.paused).reduce((a, s) => {
                const amt = parseFloat(s.amount) || 0;
                if (s.billingCycle === 'yearly') return a + (amt / 12);
                if (s.billingCycle === 'weekly') return a + (amt * 4.33);
                return a + amt;
            }, 0);
        },
        upcomingSubscriptions() {
            if (!this.appData.subscriptions) return [];
            const today = new Date();
            const todayDay = today.getDate();
            return this.appData.subscriptions
                .filter(s => !s.paused)
                .map(s => {
                    let daysUntil;
                    if (s.billingCycle === 'yearly') {
                        const nextDue = new Date(today.getFullYear(), s.dueMonth - 1, s.dueDay);
                        if (nextDue < today) nextDue.setFullYear(today.getFullYear() + 1);
                        daysUntil = Math.ceil((nextDue - today) / (1000 * 60 * 60 * 24));
                    } else if (s.billingCycle === 'weekly') {
                        daysUntil = (s.dueDay - today.getDay() + 7) % 7 || 7;
                    } else {
                        let dueDay = parseInt(s.dueDay) || 1;
                        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
                        dueDay = Math.min(dueDay, daysInMonth);
                        daysUntil = dueDay - todayDay;
                        if (daysUntil < 0) {
                            const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, dueDay);
                            daysUntil = Math.ceil((nextMonth - today) / (1000 * 60 * 60 * 24));
                        }
                    }
                    return { ...s, daysUntil };
                })
                .sort((a, b) => a.daysUntil - b.daysUntil);
        },
        cashFlowForecast() {
            const HORIZON = 30, DAY = 86400000;
            const today = new Date();
            const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const dateAt = n => new Date(base.getFullYear(), base.getMonth(), base.getDate() + n);
            const fmtDay = n => n === 0 ? 'Today' : dateAt(n).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
            const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
            const daysUntilDom = dom => {
                const want = parseInt(dom) || 1;
                const thisM = Math.min(want, daysInMonth(base.getFullYear(), base.getMonth()));
                if (thisM >= base.getDate()) return thisM - base.getDate();
                const nm = base.getMonth() + 1;
                const nd = Math.min(want, daysInMonth(base.getFullYear(), nm));
                return Math.round((new Date(base.getFullYear(), nm, nd) - base) / DAY);
            };
            const events = [];
            const push = (key, name, amount, daysUntil, label) => {
                if (daysUntil >= 0 && daysUntil <= HORIZON) {
                    events.push({ key, name, amount, daysUntil, label, dateLabel: fmtDay(daysUntil) });
                }
            };

            // 1. Subscriptions (upcomingSubscriptions already excludes paused ones)
            (this.upcomingSubscriptions || []).forEach(s => {
                const amt = parseFloat(s.amount) || 0;
                const step = s.billingCycle === 'weekly' ? 7 : HORIZON + 1;
                const paidToday = s.lastPaid && new Date(s.lastPaid).toDateString() === today.toDateString();
                for (let d = s.daysUntil; d <= HORIZON; d += step) {
                    if (d === 0 && paidToday) continue; // already in balance via markSubPaid
                    push(`sub-${s.id}-${d}`, s.name, -amt, d, 'Subscription');
                }
            });

            // 2. Unpaid loan EMIs on the configured loan due day
            (this.appData.loans || []).forEach(l => {
                if (this.isLoanPaid(l)) return;
                push(`loan-${l.id}`, l.name, -(parseFloat(l.monthlyInstallment) || 0),
                     daysUntilDom(this.appData.settings.loanDueDay), 'Loan EMI');
            });

            // 3. Recurring transactions: only next month's occurrence
            //    (this month's are already created by processRecurring, so they're in the balance)
            const nowY = base.getFullYear(), nm = base.getMonth() + 1;
            (this.appData.transactions || []).forEach(tx => {
                if (!tx.isRecurring || tx.isTransfer) return;
                const day = new Date(tx.date).getDate();
                const d = Math.round((new Date(nowY, nm, Math.min(day, daysInMonth(nowY, nm))) - base) / DAY);
                const amt = parseFloat(tx.amount) || 0;
                push(`rec-${tx.id}`, tx.note || tx.category || 'Recurring',
                     tx.type === 'income' ? amt : -amt, d, 'Recurring');
            });

            events.sort((a, b) => a.daysUntil - b.daysUntil);

            let running = this.totalBalance;
            let lowest = { balance: running, label: 'Today' };
            let totalIn = 0, totalOut = 0;
            events.forEach(ev => {
                running += ev.amount;
                ev.balanceAfter = running;
                if (ev.amount >= 0) totalIn += ev.amount; else totalOut += -ev.amount;
                if (running < lowest.balance) lowest = { balance: running, label: ev.dateLabel };
            });
            return { events, endBalance: running, endLabel: fmtDay(HORIZON), totalIn, totalOut, lowest };
        },
        loanCalcEmi() {
            const P = parseFloat(this.loanForm.amount) || 0;
            const r = this.loanForm.rate === '' ? 0 : parseFloat(this.loanForm.rate) || 0;
            const n = parseFloat(this.loanForm.months) || 0;
            if (P <= 0 || n <= 0) return 0;
            if (r === 0) return P / n;
            const mr = r / (12 * 100);
            return (P * mr * Math.pow(1 + mr, n)) / (Math.pow(1 + mr, n) - 1);
        },
        loanCalcTotal() {
            return this.loanCalcEmi * (parseFloat(this.loanForm.months) || 0);
        },
        linkedTripCurrency() {
            if (!this.txForm.linkVal || !this.txForm.linkVal.startsWith('trip-')) return null;
            const tripId = parseInt(this.txForm.linkVal.split('-')[1]);
            const trip = this.appData.trips.find(t => t.id === tripId);
            if (!trip || !trip.currency || trip.currency === this.appData.settings.currency) return null;
            return trip.currency;
        },
        cvResult() {
            const amt = parseFloat(this.cvAmount);
            if (!amt || !this.fxRates[this.cvFrom] || !this.fxRates[this.cvTo]) return null;
            // All rates stored base=USD
            const toUSD = amt / (this.fxRates[this.cvFrom] || 1);
            return toUSD * (this.fxRates[this.cvTo] || 1);
        },
        cvRate() {
            if (!this.fxRates[this.cvFrom] || !this.fxRates[this.cvTo]) return null;
            return (this.fxRates[this.cvTo] || 1) / (this.fxRates[this.cvFrom] || 1);
        },
        cvInverseRate() {
            if (!this.cvRate) return null;
            return 1 / this.cvRate;
        },
        filteredCvCurrencies() {
            const q = this.cvSearch.toLowerCase();
            if (!q) return ALL_CURRENCIES;
            return ALL_CURRENCIES.filter(c =>
                c.code.toLowerCase().includes(q) ||
                c.name.toLowerCase().includes(q) ||
                c.flag.includes(q)
            );
        },
    },

    methods: {
        // ====== TRANSLATION ======
        t(key, vars) {
            const lang = this.appData.settings.lang || 'en';
            let str = (TRANSLATIONS[lang]?.[key]) || TRANSLATIONS['en']?.[key] || key;
            if (vars) Object.keys(vars).forEach(k => str = str.replace(`{{${k}}}`, vars[k]));
            return str;
        },

        // ====== LANGUAGE DIRECTION (Arabic = RTL) ======
        applyLangDir(l) {
            const ar = l === 'ar';
            const h = document.documentElement;
            h.lang = l || 'en';
            h.dir = ar ? 'rtl' : 'ltr';
            window.__dateLoc = ar ? 'ar-AE-u-nu-latn' : 'en-GB';
        },
        dLoc() { return this.appData.settings.lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB'; },

        // ====== FORMATTING ======
        contactSupport() {
            window.location.href = 'mailto:' + (window.APP_CONFIG?.supportEmail || 'support@example.com');
        },
        devCreditTap() {
            const now = Date.now();
            this._devTaps = (this._devTaps && now - this._devTapAt < 700) ? this._devTaps + 1 : 1;
            this._devTapAt = now;
            if (this._devTaps >= 3) {
                this._devTaps = 0;
                this.contactSupport();
            }
        },
        formatMoney(amount) {
            try {
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: this.appData.settings.currency || 'USD' }).format(amount || 0);
            } catch {
                return `${this.appData.settings.currency || ''} ${(amount || 0).toFixed(2)}`;
            }
        },
        formatCurrency(amount, currency) {
            try {
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || this.appData.settings.currency }).format(amount || 0);
            } catch {
                return `${currency} ${(amount || 0).toFixed(2)}`;
            }
        },

        // ====== TRAVEL MODE HELPERS ======
        tripFxRate(currency) {
            if (!currency || currency === this.appData.settings.currency) return 1;
            return parseFloat(this.appData.settings.exchangeRates?.[currency]) || 1;
        },
        convertToHome(amount, currency) {
            return (parseFloat(amount) || 0) * this.tripFxRate(currency);
        },
        tripCurrencySpent(trip) {
            if (!trip.currency || trip.currency === this.appData.settings.currency) return null;
            return this.appData.transactions
                .filter(tx => tx.tripId == trip.id && tx.type === 'expense' && tx.originalCurrency === trip.currency)
                .reduce((a, tx) => a + parseFloat(tx.originalAmount || 0), 0);
        },
        setExchangeRate(currency, value) {
            if (!this.appData.settings.exchangeRates) this.appData.settings.exchangeRates = {};
            const rate = parseFloat(value);
            if (rate > 0) this.appData.settings.exchangeRates[currency] = rate;
            else delete this.appData.settings.exchangeRates[currency];
            this.saveData();
        },
        onForeignAmountInput() {
            const fa = parseFloat(this.txForm.foreignAmount || 0);
            if (fa > 0 && this.linkedTripCurrency) {
                this.txForm.amount = (fa * this.tripFxRate(this.linkedTripCurrency)).toFixed(2);
            } else if (!fa) {
                this.txForm.amount = '';
            }
        },
        formatDate(iso) {
            return new Date(iso).toLocaleDateString((window.__dateLoc || 'en-GB'), { day: '2-digit', month: 'short' });
        },
        formatDateFull(iso) {
            const d = new Date(iso);
            return d.toLocaleDateString((window.__dateLoc || 'en-GB'), { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' +
                   d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        },
        catStyle(cat, isIncome) {
            if (isIncome) return { icon: 'fa-arrow-down', color: 'bg-success/15 text-success' };
            return CAT_ICONS[cat] || { icon: 'fa-minus', color: 'bg-slate-500/20 text-slate-400' };
        },

        // ====== TOAST ======
        showToast(message, type = 'success', opts = {}) {
            const id = Date.now() + Math.random();
            this.toasts.push({ id, message, type, action: opts.action || null, actionLabel: opts.label || 'Undo' });
            setTimeout(() => {
                this.toasts = this.toasts.filter(t => t.id !== id);
            }, opts.action ? 6000 : 3500);
        },
        runToastAction(toast) {
            this.toasts = this.toasts.filter(t => t.id !== toast.id);
            if (typeof toast.action === 'function') toast.action();
        },
        // ====== UNDO DELETE ======
        // Removes one item from appData[key] and shows a toast with an Undo button
        removeItemWithUndo(key, id, msg, type = 'error') {
            const list = this.appData[key] || [];
            const idx = list.findIndex(x => x.id === id);
            if (idx === -1) return;
            const [removed] = list.splice(idx, 1);
            this.saveData();
            this.showToast(msg, type, {
                label: 'Undo',
                action: () => {
                    if (!this.appData[key]) this.appData[key] = [];
                    const target = this.appData[key];
                    target.splice(Math.min(idx, target.length), 0, removed);
                    this.saveData();
                    this.showToast('Restored ✓', 'success');
                }
            });
        },

        // ====== FIREBASE AUTH METHODS ======
        // Client-side password policy for new accounts: 8+ chars, at least one
        // letter and one digit. Keep this in sync with "Enable stronger Firebase
        // Auth password policy guidance" in SECURITY_SETUP.md (the authoritative
        // enforcement is configured server-side in Firebase Console → Authentication
        // → Settings → Password Policy, which this client check cannot replace).
        checkPasswordStrength(pw) {
            if (!pw || pw.length < 8) return { ok: false, message: 'Password must be at least 8 characters.' };
            if (!/[A-Za-z]/.test(pw)) return { ok: false, message: 'Password must include at least one letter.' };
            if (!/[0-9]/.test(pw)) return { ok: false, message: 'Password must include at least one number.' };
            return { ok: true, message: '' };
        },
        async fbSubmit() {
            this.fbError = '';
            if (!this.fbEmail.trim() || !this.fbPassword.trim()) {
                this.fbError = 'Please enter your email and password.';
                return;
            }
            this.fbLoading = true;
            try {
                if (this.fbTab === 'login') {
                    await window._fbSignIn(this.fbEmail.trim(), this.fbPassword);
                } else {
                    // Firebase itself only enforces a 6-char minimum — this adds a
                    // stronger client-side policy for new accounts (defense in depth;
                    // a determined attacker can still call the API directly, so this
                    // is guidance, not a security boundary on its own).
                    const pwCheck = this.checkPasswordStrength(this.fbPassword);
                    if (!pwCheck.ok) { this.fbError = pwCheck.message; this.fbLoading = false; return; }
                    await window._fbSignUp(this.fbEmail.trim(), this.fbPassword);
                    this.showToast('Account created! Welcome 🎉', 'success');
                }
            } catch (e) {
                const msgs = {
                    'auth/user-not-found': 'No account found with this email.',
                    'auth/wrong-password': 'Incorrect password. Try again.',
                    'auth/invalid-credential': 'Invalid email or password.',
                    'auth/email-already-in-use': 'This email is already registered. Please login.',
                    'auth/invalid-email': 'Please enter a valid email address.',
                    'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
                    'auth/operation-not-allowed': 'Email sign-in is not enabled for this app yet.',
                    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
                    'auth/network-request-failed': 'Network error. Check your connection.',
                };
                this.fbError = msgs[e.code] || e.message || 'Something went wrong. Please try again.';
            }
            this.fbLoading = false;
        },
        async fbSubmitAndClose() {
            await this.fbSubmit();
            // firebaseUser is set asynchronously via onAuthStateChanged, so check fbError instead
            if (!this.fbError) { this.showFbModal = false; this.showToast('Logged in successfully ✓', 'success'); }
        },
        async fbLogout() {
            try { await window._fbSignOut(); } catch(e) {}
            this.firebaseUser = null;
            this.stopRealtimeSync();
            this.showToast('Signed out from Firebase.', 'info');
        },
        async deleteCloudAccount() {
            if (!this.firebaseUser || !window._fbDeleteAccount) return;
            const ok = await uiConfirm(
                'Permanently delete your cloud account and ALL synced cloud data (transactions, trips, savings, loans, receipts)? Your local device data stays intact unless you reset it separately.',
                { danger: true, lang: this.appData.settings.lang }
            );
            if (!ok) return;

            this.cloudSyncStatus = 'syncing';
            this.cloudSyncMsg = 'Deleting cloud account & data...';
            try {
                const uid = this.firebaseUser.uid;
                this.stopRealtimeSync();

                if (window._fbDb) {
                    const userRef = window._fbDb.collection('users').doc(uid);
                    const subcols = ['transactions', 'trips', 'savings', 'loans', 'lentMoneys', 'subscriptions', 'investments'];
                    for (const col of subcols) {
                        const snap = await userRef.collection(col).get();
                        for (let i = 0; i < snap.docs.length; i += 500) {
                            const batch = window._fbDb.batch();
                            snap.docs.slice(i, i + 500).forEach(d => batch.delete(d.ref));
                            await batch.commit();
                        }
                    }
                    await userRef.delete();
                }

                if (window._fbStorage) {
                    try {
                        const listRes = await window._fbStorage.ref(`receipts/${uid}`).listAll();
                        await Promise.all(listRes.items.map(item => item.delete()));
                    } catch (_) { /* no receipts or already empty */ }
                }

                try {
                    await window._fbDeleteAccount();
                } catch (authErr) {
                    if (authErr && authErr.code === 'auth/requires-recent-login') {
                        const pw = await uiPrompt('For security, enter your account password to confirm permanent deletion:', {
                            inputType: 'password',
                            lang: this.appData.settings.lang
                        });
                        if (!pw) {
                            this.cloudSyncStatus = 'offline';
                            this.cloudSyncMsg = 'Account deletion cancelled.';
                            return;
                        }
                        await window._fbReauthenticate(pw);
                        await window._fbDeleteAccount();
                    } else {
                        throw authErr;
                    }
                }

                this.firebaseUser = null;
                this.cloudSyncStatus = 'offline';
                this.cloudSyncMsg = '';
                this.showToast('Cloud account and synced data permanently deleted.', 'success');
            } catch (e) {
                console.warn('[AccountDelete] Failed:', e);
                this.cloudSyncStatus = 'error';
                this.cloudSyncMsg = e.message || 'Could not delete account.';
                this.showToast('Account deletion failed: ' + (e.message || 'Try signing in again first.'), 'error');
            }
        },

        // ====== AUTH ======
        // pinPadLen: how many digits the pad currently expects. 6+ for any
        // new/current PIN, 4 only for the one-time "verify your OLD PIN"
        // migration step (old installs used 4-digit PINs).
        pinPadLen() {
            if (this.securityMode === 'unlock') {
                const rec = window.SecurityCore.loadRecord();
                return (rec && rec.pinLen) || 6;
            }
            return this.pinStage === 'old' ? 4 : 6;
        },
        pinInput(val) {
            if (this.securityBusy) return;
            if (val === 'bio') { this.verifyBiometric(); return; }
            if (this.lockRemaining > 0) return;
            const maxLen = this.pinPadLen();
            if (val === 'del') { this.pinBuffer = this.pinBuffer.slice(0, -1); return; }
            if (this.pinBuffer.length < maxLen) this.pinBuffer += val;
            if (this.pinBuffer.length === maxLen) {
                setTimeout(() => this.handlePinComplete(), 120);
            }
        },
        // Routes a completed PIN entry to the right flow depending on
        // securityMode: plain unlock, first-run setup, or legacy migration.
        async handlePinComplete() {
            if (this.securityMode === 'unlock') { await this.attemptLogin(); return; }

            if (this.securityMode === 'migrate_verify_old' && this.pinStage === 'old') {
                if (btoa(this.pinBuffer) === (this.migrationSource?.settings?.pin)) {
                    this.pinBuffer = '';
                    this.pinStage = 'new';
                } else {
                    this.pinError = true;
                    this.pinBuffer = '';
                    setTimeout(() => { this.pinError = false; }, 2000);
                }
                return;
            }
            if (this.pinStage === 'new') {
                if (this.pinBuffer.length < 6) {
                    this.showToast(this.t('pin_invalid'), 'error');
                    this.pinBuffer = '';
                    return;
                }
                this.pendingNewPin = this.pinBuffer;
                this.pinBuffer = '';
                this.pinStage = 'confirm';
                return;
            }
            if (this.pinStage === 'confirm') {
                if (this.pinBuffer !== this.pendingNewPin) {
                    this.showToast(this.t('pin_invalid'), 'error');
                    this.pinBuffer = '';
                    this.pendingNewPin = '';
                    this.pinStage = 'new';
                    return;
                }
                await this.finishPinSetup(this.pendingNewPin);
            }
        },
        // Called once (first run, or migrating an old install) to derive the
        // PBKDF2 hash + AES-GCM key, encrypt all data under it, and store only
        // the hash+salt (never the PIN or the key) going forward.
        async finishPinSetup(newPin) {
            this.securityBusy = true;
            try {
                const salt = window.SecurityCore.randomBytes(16);
                const iterations = window.SecurityCore.PBKDF2_ITER;
                const { verifierB64, encBytes, cryptoKey } = await window.SecurityCore.derive(newPin, salt, iterations);

                if (this.migrationSource) {
                    this.appData = this.buildAppDataFromLegacy(this.migrationSource);
                }

                window._secKey = cryptoKey;
                window._secKeyRawBits = encBytes;
                if (window._receiptIDB) window._receiptIDB.setKey(cryptoKey);

                window.SecurityCore.saveRecord({
                    v: 1, salt: window.SecurityCore.b64(salt), iterations, pinLen: newPin.length,
                    verifier: verifierB64, attempts: 0, lockStage: 0, lockUntil: null, bio: null
                });

                // Re-encrypt any legacy plaintext receipt images under the new key
                if (window._receiptIDB) await window._receiptIDB.migrateAllToEncrypted();
                await this.persistEncrypted();

                // Old plaintext copies are no longer needed — remove them so
                // nothing unencrypted is left on disk.
                ['aloneMgtProV5', 'aloneMgtProV4', 'aloneMgtProV3'].forEach(k => localStorage.removeItem(k));

                this.migrationSource = null;
                this.securityMode = 'unlock';
                this.pinEnabled = true;
                this.pinBuffer = ''; this.pendingNewPin = ''; this.pinStage = 'new';
                this.isAuthenticated = true;
                this.applyTheme();
                this.showToast(this.t('pin_updated'));
                this.$nextTick(() => {
                    this.processRecurring(); this.checkAndNotify(); this.snapshotNetWorth(); this.renderNWChart(); this.checkBackupDue(); this.loadReceiptsFromIDB();
                    if (this.firebaseUser) this.loadFromCloud().then(() => this.startRealtimeSync());
                });
            } catch (e) {
                console.error('[Security] PIN setup failed:', e);
                this.showToast('Something went wrong setting up your PIN. Please try again.', 'error');
            } finally {
                this.securityBusy = false;
            }
        },

        // Maps an old (V3/V4/V5) localStorage blob into the current appData shape.
        buildAppDataFromLegacy(src) {
            return {
                transactions: src.transactions || [],
                trips: src.trips || [],
                savings: src.savings || [],
                loans: src.loans || [],
                lentMoneys: src.lentMoneys || [],
                subscriptions: src.subscriptions || [],
                investments: src.investments || [],
                categories: (src.categories && src.categories.length) ? src.categories : [...DEFAULT_CATEGORIES],
                wallets: (src.wallets && src.wallets.length) ? src.wallets : JSON.parse(JSON.stringify(DEFAULT_WALLETS)),
                settings: {
                    currency: src.settings?.currency || 'LKR',
                    budget: src.settings?.budget || 50000,
                    bioEnabled: false, // old biometric trust model is gone — must re-register under the new key-release scheme
                    theme: src.settings?.theme || 'dark',
                    lang: src.settings?.lang || 'en',
                    categoryBudgets: src.settings?.categoryBudgets || {},
                    notifEnabled: src.settings?.notifEnabled || false,
                    loanDueDay: src.settings?.loanDueDay || 1,
                    exchangeRates: src.settings?.exchangeRates || {},
                    lastBackup: src.settings?.lastBackup || null,
                    backupReminderOn: src.settings?.backupReminderOn !== false,
                    backupReminderDays: src.settings?.backupReminderDays || 7,
                    backupSnoozeUntil: src.settings?.backupSnoozeUntil || null,
                    autoBackup: src.settings?.autoBackup || false,
                    emergencyMonths: src.settings?.emergencyMonths || 6,
                    netWorthHistory: Array.isArray(src.settings?.netWorthHistory) ? src.settings.netWorthHistory : []
                }
            };
        },

        // ====== OPTIONAL PIN ======
        // No PIN set → the data is still AES-GCM encrypted, but with a random
        // device key kept in this browser's storage, so the app opens straight
        // away. Setting a PIN in Settings swaps that for a PIN-derived key.
        async startNoPinMode() {
            const SC = window.SecurityCore;
            try {
                let rec = SC.loadRecord();
                let keyBytes;
                if (rec && rec.noPin && rec.key) {
                    keyBytes = SC.unb64(rec.key);
                } else {
                    keyBytes = SC.randomBytes(32);
                    rec = { v: 1, noPin: true, key: SC.b64(keyBytes), bio: null };
                    SC.saveRecord(rec);
                }
                const cryptoKey = await SC.importAesKey(keyBytes);
                window._secKey = cryptoKey;
                window._secKeyRawBits = keyBytes;
                if (window._receiptIDB) window._receiptIDB.setKey(cryptoKey);

                const envelope = SC.loadEnvelope();
                if (this.migrationSource) {
                    this.appData = this.buildAppDataFromLegacy(this.migrationSource);
                    if (window._receiptIDB) await window._receiptIDB.migrateAllToEncrypted();
                } else if (envelope) {
                    try {
                        this.appData = this.sanitizeCloudData(await SC.decryptJSON(cryptoKey, envelope));
                    } catch (e) {
                        console.error('[Security] could not read stored data, keeping a backup copy:', e);
                        try { localStorage.setItem(SC.DATA_KEY + '_unreadable_backup', JSON.stringify(envelope)); } catch (e2) {}
                        this.showToast('Stored data could not be read — starting fresh (a backup copy was kept).', 'error');
                    }
                }
                await this.persistEncrypted();
                if (this.migrationSource) {
                    ['aloneMgtProV5', 'aloneMgtProV4', 'aloneMgtProV3'].forEach(k => localStorage.removeItem(k));
                    this.migrationSource = null;
                }
                this.pinEnabled = false;
                this.securityMode = 'nopin';
                this.isAuthenticated = true;
                this.applyTheme();
                this.$nextTick(() => {
                    this.processRecurring(); this.checkAndNotify(); this.snapshotNetWorth(); this.renderNWChart(); this.checkBackupDue(); this.loadReceiptsFromIDB();
                    if (this.firebaseUser) this.loadFromCloud().then(() => this.startRealtimeSync());
                });
            } catch (e) {
                console.error('[Security] no-PIN start failed:', e);
                this.showToast('Something went wrong starting the app. Please reload.', 'error');
            } finally {
                this.booting = false;
            }
        },
        togglePinSetting() {
            if (this.pinEnabled) {
                this.showPinSetup = false;
                this.showPinOff = !this.showPinOff;
                this.pinOffForm = { current: '' };
            } else {
                this.showPinOff = false;
                this.showPinSetup = !this.showPinSetup;
                this.pinSetupForm = { newPin: '', confirm: '' };
            }
        },
        // Re-encrypts everything (app data + receipt images) under a new key.
        async _rekey(newKey, newKeyBytes) {
            const oldReceipts = window._receiptIDB ? await window._receiptIDB.getAll() : [];
            window._secKey = newKey;
            window._secKeyRawBits = newKeyBytes;
            if (window._receiptIDB) {
                window._receiptIDB.setKey(newKey);
                for (const r of oldReceipts) { await window._receiptIDB.save(r.id, r.dataUrl); }
            }
            await this.persistEncrypted();
        },
        // Settings → turn PIN ON
        async enablePIN() {
            const f = this.pinSetupForm;
            if (!/^[0-9]{6}$/.test(f.newPin) || f.newPin !== f.confirm) {
                this.showToast(this.t('pin_invalid'), 'error');
                return;
            }
            this.securityBusy = true;
            try {
                const SC = window.SecurityCore;
                const salt = SC.randomBytes(16);
                const iterations = SC.PBKDF2_ITER;
                const { verifierB64, encBytes, cryptoKey } = await SC.derive(f.newPin, salt, iterations);
                await this._rekey(cryptoKey, encBytes);
                SC.saveRecord({
                    v: 1, salt: SC.b64(salt), iterations, pinLen: f.newPin.length,
                    verifier: verifierB64, attempts: 0, lockStage: 0, lockUntil: null, bio: null
                });
                this.pinEnabled = true;
                this.securityMode = 'unlock';
                this.showPinSetup = false;
                this.pinSetupForm = { newPin: '', confirm: '' };
                // Security ON → Biometric Unlock ON too (needs a fingerprint / face
                // / device-unlock prompt; if the device can't do it, PIN still works).
                const bioOk = await this.registerBiometric({ quiet: true });
                this.bioActive = bioOk;
                this.appData.settings.bioEnabled = bioOk;
                this.saveData();
                this.showToast(bioOk
                    ? this.pdfL('PIN + Biometric unlock enabled ✓', 'PIN සහ Biometric සක්‍රිය කළා ✓')
                    : this.pdfL('PIN enabled ✓ — biometric unlock is not available on this device/browser, so the PIN will be used.', 'PIN සක්‍රිය කළා ✓ — මේ device/browser එකේ biometric නෑ, PIN එක පාවිච්චි වෙනවා.'));
            } catch (e) {
                console.error('[Security] enablePIN failed:', e);
                this.showToast('Something went wrong setting your PIN.', 'error');
            } finally {
                this.securityBusy = false;
            }
        },
        // Settings → turn PIN OFF (needs the current PIN)
        async disablePIN() {
            const rec = window.SecurityCore.loadRecord();
            if (!rec || rec.noPin) { this.pinEnabled = false; this.showPinOff = false; return; }
            this.securityBusy = true;
            try {
                const SC = window.SecurityCore;
                const { verifierB64 } = await SC.derive(this.pinOffForm.current, SC.unb64(rec.salt), rec.iterations);
                if (!SC.timingSafeEqualB64(verifierB64, rec.verifier)) {
                    this.showToast(this.t('pin_incorrect'), 'error');
                    return;
                }
                const keyBytes = SC.randomBytes(32);
                const newKey = await SC.importAesKey(keyBytes);
                await this._rekey(newKey, keyBytes);
                SC.saveRecord({ v: 1, noPin: true, key: SC.b64(keyBytes), bio: null });
                this.bioActive = false;
                if (this.appData.settings.bioEnabled) { this.appData.settings.bioEnabled = false; this.saveData(); }
                this.pinEnabled = false;
                this.securityMode = 'nopin';
                this.showPinOff = false;
                this.pinOffForm = { current: '' };
                this.showToast(this.pdfL('PIN removed — the app will open without a PIN.', 'PIN අයින් කළා — දැන් PIN නැතුව ඇරෙනවා.'), 'info');
            } catch (e) {
                console.error('[Security] disablePIN failed:', e);
                this.showToast('Something went wrong removing your PIN.', 'error');
            } finally {
                this.securityBusy = false;
            }
        },
        async attemptLogin() {
            const rec = window.SecurityCore.loadRecord();
            if (!rec) { this.securityMode = 'first_run'; this.pinBuffer = ''; return; }
            const status = window.SecurityCore.lockStatus(rec);
            if (status.locked) {
                this.lockRemaining = status.remaining;
                this.pinBuffer = '';
                this.pinError = true;
                return;
            }
            this.securityBusy = true;
            try {
                const salt = window.SecurityCore.unb64(rec.salt);
                const { verifierB64, encBytes, cryptoKey } = await window.SecurityCore.derive(this.pinBuffer, salt, rec.iterations);
                if (window.SecurityCore.timingSafeEqualB64(verifierB64, rec.verifier)) {
                    const envelope = window.SecurityCore.loadEnvelope();
                    let decrypted = null;
                    try { decrypted = await window.SecurityCore.decryptJSON(cryptoKey, envelope); }
                    catch (e) { console.error('[Security] decrypt failed despite correct PIN:', e); }

                    if (decrypted) {
                        window._secKey = cryptoKey;
                        window._secKeyRawBits = encBytes;
                        if (window._receiptIDB) window._receiptIDB.setKey(cryptoKey);
                        this.appData = this.sanitizeCloudData(decrypted);
                        window.SecurityCore.registerSuccess(rec);
                        window.SecurityCore.saveRecord(rec);
                        this.pinError = false;
                        this.pinBuffer = '';
                        this.isAuthenticated = true;
                        this.applyTheme();
                        this.$nextTick(() => {
                    this.processRecurring(); this.checkAndNotify(); this.snapshotNetWorth(); this.renderNWChart(); this.checkBackupDue(); this.loadReceiptsFromIDB();
                    if (this.firebaseUser) this.loadFromCloud().then(() => this.startRealtimeSync());
                });
                    } else {
                        this.pinError = true;
                        this.pinBuffer = '';
                        this.showToast('Could not unlock your data. Please try again.', 'error');
                    }
                } else {
                    window.SecurityCore.registerFailure(rec);
                    window.SecurityCore.saveRecord(rec);
                    const status2 = window.SecurityCore.lockStatus(rec);
                    this.lockRemaining = status2.remaining;
                    this.pinError = true;
                    this.pinBuffer = '';
                    setTimeout(() => { this.pinError = false; }, 2500);
                }
            } finally {
                this.securityBusy = false;
            }
        },
        async logout() {
            // Save current data before locking (wait for the async AES-GCM
            // write to finish, otherwise reload can cut it off)
            try { await this.persistEncrypted(); } catch (e) { console.warn('[logout] save failed:', e); }
            // If Firebase user is signed in, sign them out properly
            try { if (window._fbSignOut) await window._fbSignOut(); } catch (e) {}
            // Lock app with PIN/bio screen — reload also wipes the in-memory
            // encryption key (window._secKey / _secKeyRawBits), which is the point.
            location.reload();
        },
        // ====== BIOMETRIC (WebAuthn + PRF extension) ======
        // Realistic limitation (client-only app, no server to verify anything):
        // WebAuthn here can only ever be a *convenience* that releases the
        // already-PIN-derived encryption key via the platform authenticator's
        // PRF extension. It is NOT a replacement authentication check — the
        // key it releases is the exact same key the PIN derives, wrapped
        // with a key that only comes out of the authenticator after Face/
        // Touch ID or device unlock. If the browser/device does not support
        // the PRF extension, biometric unlock is simply unavailable — we
        // don't fake a weaker fallback.
        async verifyBiometric(opts) {
            const auto = !!(opts && opts.auto);
            if (this.securityBusy || this.isAuthenticated) return;
            const rec = window.SecurityCore.loadRecord();
            if (!window.PublicKeyCredential || !rec || !rec.bio) {
                this.bioActive = false;
                if (!auto) this.showToast('Biometric unlock is not set up. Please use your PIN.', 'error');
                return;
            }
            const status = window.SecurityCore.lockStatus(rec);
            if (status.locked) { this.lockRemaining = status.remaining; return; }

            const rpId = window.location.hostname || 'localhost';
            const credentialId = window.SecurityCore.unb64(rec.bio.credId);
            const prfSalt = window.SecurityCore.unb64(rec.bio.prfSalt);
            const challenge = window.SecurityCore.randomBytes(32);

            try {
                const assertion = await navigator.credentials.get({
                    publicKey: {
                        challenge, rpId,
                        allowCredentials: [{ type: 'public-key', id: credentialId, transports: ['internal'] }],
                        userVerification: 'required',
                        extensions: { prf: { eval: { first: prfSalt } } },
                        timeout: 60000
                    }
                });
                const prfResults = assertion.getClientExtensionResults().prf;
                if (!prfResults || !prfResults.results || !prfResults.results.first) throw new Error('No PRF output from authenticator');

                const wrapKeyBytes = await window.SecurityCore.sha256(new Uint8Array(prfResults.results.first));
                const wrapKey = await crypto.subtle.importKey('raw', wrapKeyBytes, 'AES-GCM', false, ['decrypt']);
                const wrapIv = window.SecurityCore.unb64(rec.bio.wrapIv);
                const wrappedBytes = window.SecurityCore.unb64(rec.bio.wrapped);
                const encBytesBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: wrapIv }, wrapKey, wrappedBytes);
                const encBytes = new Uint8Array(encBytesBuf);
                const cryptoKey = await window.SecurityCore.importAesKey(encBytes);

                const envelope = window.SecurityCore.loadEnvelope();
                const decrypted = await window.SecurityCore.decryptJSON(cryptoKey, envelope);

                window._secKey = cryptoKey;
                window._secKeyRawBits = encBytes;
                if (window._receiptIDB) window._receiptIDB.setKey(cryptoKey);
                this.appData = this.sanitizeCloudData(decrypted);
                window.SecurityCore.registerSuccess(rec);
                window.SecurityCore.saveRecord(rec);
                this.isAuthenticated = true;
                this.applyTheme();
                this.$nextTick(() => {
                    this.processRecurring(); this.checkAndNotify(); this.snapshotNetWorth(); this.renderNWChart(); this.checkBackupDue(); this.loadReceiptsFromIDB();
                    if (this.firebaseUser) this.loadFromCloud().then(() => this.startRealtimeSync());
                });
            } catch (e) {
                console.error("Biometric Verify Error:", e);
                // User dismissed the prompt → stay quiet on the automatic prompt
                const cancelled = e && (e.name === 'NotAllowedError' || e.name === 'AbortError');
                if (!(auto && cancelled)) this.showToast('Biometric failed. Please use PIN.', 'error');
            }
        },

        async registerBiometric(opts) {
            const quiet = !!(opts && opts.quiet);
            const say = (m) => { if (!quiet) this.showToast(m, 'error'); };
            if (!window.PublicKeyCredential) {
                say('Biometrics not supported on this device/browser.');
                return false;
            }
            try {
                if (PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable &&
                    !(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())) {
                    say('No fingerprint / face / screen-lock is set up on this device, so biometric unlock is unavailable.');
                    return false;
                }
            } catch (e) { /* fall through and let create() decide */ }
            if (!window._secKeyRawBits) {
                say('Please unlock with your PIN again, then retry.');
                return false;
            }

            const rpId = window.location.hostname || 'localhost';
            const userId = window.SecurityCore.randomBytes(16);
            const challenge = window.SecurityCore.randomBytes(32);
            const prfSalt = window.SecurityCore.utf8('AloneMgtPro-biometric-key-v1-saltsalt').slice(0, 32);

            try {
                const credential = await navigator.credentials.create({
                    publicKey: {
                        challenge,
                        rp: { name: 'AloneMgt Pro', id: rpId },
                        user: { id: userId, name: 'AloneMgt User', displayName: 'AloneMgt User' },
                        pubKeyCredParams: [
                            { type: 'public-key', alg: -7 },
                            { type: 'public-key', alg: -257 }
                        ],
                        authenticatorSelection: {
                            authenticatorAttachment: 'platform',
                            userVerification: 'required',
                            residentKey: 'required'
                        },
                        extensions: { prf: {} },
                        timeout: 60000
                    }
                });

                const createResults = credential.getClientExtensionResults();
                if (!createResults || !createResults.prf || createResults.prf.enabled === false) {
                    say('This device/browser does not support the secure key-release extension (PRF) needed for biometric unlock. Please keep using your PIN.');
                    return false;
                }

                const credentialId = new Uint8Array(credential.rawId);
                const assertion = await navigator.credentials.get({
                    publicKey: {
                        challenge: window.SecurityCore.randomBytes(32),
                        rpId,
                        allowCredentials: [{ type: 'public-key', id: credentialId, transports: ['internal'] }],
                        userVerification: 'required',
                        extensions: { prf: { eval: { first: prfSalt } } },
                        timeout: 60000
                    }
                });
                const prfResults = assertion.getClientExtensionResults().prf;
                if (!prfResults || !prfResults.results || !prfResults.results.first) {
                    say('Biometric key release failed. Please use your PIN.');
                    return false;
                }

                const wrapKeyBytes = await window.SecurityCore.sha256(new Uint8Array(prfResults.results.first));
                const wrapKey = await crypto.subtle.importKey('raw', wrapKeyBytes, 'AES-GCM', false, ['encrypt']);
                const wrapIv = window.SecurityCore.randomBytes(12);
                const wrapped = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: wrapIv }, wrapKey, window._secKeyRawBits);

                const rec = window.SecurityCore.loadRecord();
                rec.bio = {
                    credId: window.SecurityCore.b64(credentialId),
                    prfSalt: window.SecurityCore.b64(prfSalt),
                    wrapIv: window.SecurityCore.b64(wrapIv),
                    wrapped: window.SecurityCore.b64(wrapped)
                };
                window.SecurityCore.saveRecord(rec);
                return true;
            } catch (e) {
                console.error("Biometric Setup Error:", e);
                say('Biometric registration failed or cancelled.');
                return false;
            }
        },

        // ====== PERSISTENCE ======
        // Encrypts appData with the in-memory AES-GCM key and writes the
        // ciphertext envelope to localStorage. Never writes plaintext.
        async persistEncrypted() {
            if (!window._secKey) return; // locked / not yet set up — nothing to do
            this.snapshotNetWorth();
            const dataForStorage = JSON.parse(JSON.stringify(this.appData));
            dataForStorage.transactions = dataForStorage.transactions.map(tx => {
                if (tx.receiptImage && tx.receiptImage.startsWith('data:')) {
                    // Base64 image → IndexedDB save, AES-GCM encrypted (fire-and-forget)
                    if (window._receiptIDB) window._receiptIDB.save(String(tx.id), tx.receiptImage);
                    const { receiptImage, ...rest } = tx;
                    return rest;
                }
                return tx; // URL ලෙස save වෙලා ඇති නම් (Firebase Storage URL) — keep as-is
            });
            // ── FIX: _syncedAt timestamp set කරනවා — cloud sync local data overwrite කරන්නේ නෑ ──
            dataForStorage._syncedAt = new Date().toISOString();
            try {
                const envelope = await window.SecurityCore.encryptJSON(window._secKey, dataForStorage);
                window.SecurityCore.saveEnvelope(envelope);
            } catch (e) {
                console.warn('[Storage] encrypted save failed:', e);
            }
        },
        saveData() {
            this.persistEncrypted();
            // Debounced cloud save — avoids hammering Firestore on rapid edits
            if (this._syncDebounce) clearTimeout(this._syncDebounce);
            this._syncDebounce = setTimeout(() => this.saveToCloud(), 1200);
        },

        // ====== CLOUD SYNC (Firestore — subcollection structure) ======
        async saveToCloud() {
            if (!window._fbDb || !this.firebaseUser) return;
            if (!navigator.onLine) {
                this.cloudSyncStatus = 'offline';
                this.cloudSyncMsg = 'No internet connection';
                return;
            }
            this.cloudSyncStatus = 'syncing';
            try {
                const uid = this.firebaseUser.uid;
                const userRef = window._fbDb.collection('users').doc(uid);
                const syncedAt = new Date().toISOString();

                // Main doc: settings/categories/wallets විතරක් (small — 1MB limit safe)
                await userRef.set({
                    settings: this.appData.settings,
                    categories: this.appData.categories,
                    wallets: this.appData.wallets,
                    _syncedAt: syncedAt
                });

                // Large arrays subcollections ලෙස save (per-document, 1MB limit problem නෑ)
                const SUBCOLS = [
                    { key: 'transactions', strip: tx => { const { receiptImage, ...r } = tx; /* keep https Storage URLs so they sync; never push base64 */ return (typeof receiptImage === 'string' && receiptImage.startsWith('https://')) ? { ...r, receiptImage } : r; } },
                    { key: 'trips' },
                    { key: 'savings' },
                    { key: 'loans' },
                    { key: 'lentMoneys' },
                    { key: 'subscriptions' },
                    { key: 'investments' },
                ];

                for (const { key, strip } of SUBCOLS) {
                    const items = this.appData[key] || [];
                    const colRef = userRef.collection(key);

                    // Delete වෙච්ච items detect කරන්න existing IDs ගන්නවා
                    const existSnap = await colRef.get();
                    const existIds = new Set(existSnap.docs.map(d => d.id));
                    const curIds = new Set(items.map(i => String(i.id)));

                    const ops = [];
                    items.forEach(item => {
                        const data = strip ? strip(item) : { ...item };
                        ops.push({ type: 'set', id: String(item.id), data });
                    });
                    existIds.forEach(id => {
                        if (!curIds.has(id)) ops.push({ type: 'del', id });
                    });

                    // Firestore batch limit 500 — chunked commits
                    for (let i = 0; i < ops.length; i += 500) {
                        const batch = window._fbDb.batch();
                        ops.slice(i, i + 500).forEach(op => {
                            const ref = colRef.doc(op.id);
                            op.type === 'set' ? batch.set(ref, op.data) : batch.delete(ref);
                        });
                        await batch.commit();
                    }
                }

                this.cloudSyncStatus = 'synced';
                this.cloudSyncMsg = 'Synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            } catch (e) {
                console.warn('[Firestore] Save failed:', e);
                this.cloudSyncStatus = 'error';
                const errCode = e.code || '';
                if (errCode === 'permission-denied') {
                    this.cloudSyncMsg = 'Permission denied';
                } else if (errCode === 'unavailable' || !navigator.onLine) {
                    this.cloudSyncMsg = 'No internet connection';
                    this.cloudSyncStatus = 'offline';
                } else {
                    this.cloudSyncMsg = 'Sync failed — will retry';
                }
            }
        },

        // Ensures cloud data always has all required fields — prevents crashes from old/incomplete cloud data
        sanitizeCloudData(data) {
            if (!data) return data;
            // Ensure all array fields exist
            const arrKeys = ['transactions', 'trips', 'savings', 'loans', 'lentMoneys', 'subscriptions', 'investments', 'categories', 'wallets'];
            arrKeys.forEach(k => { if (!Array.isArray(data[k])) data[k] = []; });
            // Ensure categories has at least defaults
            if (!data.categories || data.categories.length === 0) data.categories = [...DEFAULT_CATEGORIES];
            // Ensure wallets has at least one default
            if (!data.wallets || data.wallets.length === 0) data.wallets = JSON.parse(JSON.stringify(DEFAULT_WALLETS));
            // Ensure settings object and all sub-fields
            if (!data.settings || typeof data.settings !== 'object') data.settings = {};
            const s = data.settings;
            if (!s.currency) s.currency = 'LKR';
            if (!s.budget) s.budget = 50000;
            // PIN hash/salt and bioCredentialId are NEVER stored in appData/cloud
            // data at all any more (see SecurityCore / 'aloneMgtProSecurity') —
            // if an old cloud document still has a leftover 'pin' field from
            // before this update, strip it rather than resurrecting it.
            delete s.pin; delete s.pinEnabled; delete s.bioCredentialId;
            if (typeof s.bioEnabled === 'undefined') s.bioEnabled = false;
            if (!s.theme) s.theme = 'dark';
            if (!s.lang) s.lang = 'en';
            if (!s.categoryBudgets || typeof s.categoryBudgets !== 'object') s.categoryBudgets = {};
            if (typeof s.notifEnabled === 'undefined') s.notifEnabled = false;
            if (!s.loanDueDay) s.loanDueDay = 1;
            if (!s.exchangeRates || typeof s.exchangeRates !== 'object') s.exchangeRates = {};
            if (typeof s.backupReminderOn === 'undefined') s.backupReminderOn = true;
            if (!s.backupReminderDays) s.backupReminderDays = 7;
            if (typeof s.autoBackup === 'undefined') s.autoBackup = false;
            if (!s.emergencyMonths) s.emergencyMonths = 6;
            if (!Array.isArray(s.netWorthHistory)) s.netWorthHistory = [];
            // Migrate plain text PIN if needed
            if (s.pin && s.pin.length === 4) s.pin = btoa(s.pin);
            return data;
        },

        async loadFromCloud(retryCount = 0) {
            if (!window._fbDb || !this.firebaseUser) return;
            // Never pull cloud data into memory before the local PIN unlock —
            // otherwise decrypted-equivalent financial data would sit in JS
            // memory (inspectable via devtools) while the lock screen is still
            // showing, defeating the PIN entirely.
            if (!this.isAuthenticated || !window._secKey) return;
            // Don't attempt if offline
            if (!navigator.onLine) {
                this.cloudSyncStatus = 'offline';
                this.cloudSyncMsg = 'No internet connection';
                return;
            }
            this.cloudSyncStatus = 'syncing';
            this.cloudSyncMsg = retryCount > 0 ? `Retrying… (${retryCount}/3)` : '';
            try {
                const uid = this.firebaseUser.uid;
                const userRef = window._fbDb.collection('users').doc(uid);
                const doc = await userRef.get();

                if (doc.exists) {
                    const cloudData = doc.data();
                    delete cloudData._syncedAt;

                    const KEYS = ['transactions', 'trips', 'savings', 'loans', 'lentMoneys', 'subscriptions', 'investments'];

                    // ── Migration: old single-doc format → subcollections ──
                    if (Array.isArray(cloudData.transactions)) {
                        console.log('[Firestore] Old format detected — migrating to subcollections...');
                        const oldData = { ...cloudData };
                        for (const key of KEYS) {
                            const items = oldData[key] || [];
                            const colRef = userRef.collection(key);
                            for (let i = 0; i < items.length; i += 500) {
                                const batch = window._fbDb.batch();
                                items.slice(i, i + 500).forEach(item => {
                                    const data = key === 'transactions'
                                        ? (() => { const { receiptImage, ...r } = item; return (typeof receiptImage === 'string' && receiptImage.startsWith('https://')) ? { ...r, receiptImage } : r; })()
                                        : { ...item };
                                    batch.set(colRef.doc(String(item.id)), data);
                                });
                                await batch.commit();
                            }
                        }
                        // Main doc update — arrays නැතිව (settings/categories/wallets only)
                        await userRef.set({
                            settings: oldData.settings,
                            categories: oldData.categories,
                            wallets: oldData.wallets,
                            _syncedAt: new Date().toISOString()
                        });
                        KEYS.forEach(k => { cloudData[k] = oldData[k] || []; });
                    } else {
                        // ── New subcollection format — load each collection ──
                        await Promise.all(KEYS.map(async key => {
                            const snap = await userRef.collection(key).get();
                            cloudData[key] = snap.docs.map(d => d.data());
                        }));
                    }

                    // Receipt images restore + LOCAL → CLOUD merge.
                    // localData is just the already-decrypted in-memory appData —
                    // we no longer read localStorage directly (it's AES-GCM
                    // ciphertext now, see SecurityCore / 'aloneMgtProV6').
                    let localData = this.appData;
                    if (localData?.transactions) {
                        const localReceiptMap = {};
                        localData.transactions.forEach(tx => {
                            if (tx.receiptImage) localReceiptMap[tx.id] = tx.receiptImage;
                        });
                        // Restore receipt images on cloud transactions
                        cloudData.transactions = (cloudData.transactions || []).map(tx => ({
                            ...tx,
                            receiptImage: localReceiptMap[tx.id] || tx.receiptImage || null
                        }));

                        // ── MERGE: local-only transactions add to cloud data ──
                        const cloudIds = new Set((cloudData.transactions || []).map(tx => String(tx.id)));
                        const localOnlyTxs = localData.transactions.filter(tx => !cloudIds.has(String(tx.id)));
                        if (localOnlyTxs.length > 0) {
                            console.log(`[Merge] Adding ${localOnlyTxs.length} local-only transactions to cloud data`);
                            cloudData.transactions = [...(cloudData.transactions || []), ...localOnlyTxs];
                        }

                        // ── MERGE other collections (trips, savings, loans, etc.) ──
                        const MERGE_KEYS = ['trips', 'savings', 'loans', 'lentMoneys', 'subscriptions', 'investments'];
                        MERGE_KEYS.forEach(key => {
                            if (localData[key] && localData[key].length > 0) {
                                const cloudKeyIds = new Set((cloudData[key] || []).map(i => String(i.id)));
                                const localOnly = localData[key].filter(i => !cloudKeyIds.has(String(i.id)));
                                if (localOnly.length > 0) {
                                    console.log(`[Merge] Adding ${localOnly.length} local-only ${key} to cloud data`);
                                    cloudData[key] = [...(cloudData[key] || []), ...localOnly];
                                }
                            }
                        });
                    }

                    this.appData = this.sanitizeCloudData(cloudData);
                    await this.persistEncrypted();
                    // If we merged local data → push merged state back to cloud
                    await this.saveToCloud();
                    // IndexedDB receipt images merge
                    await this.loadReceiptsFromIDB();
                    this.applyTheme();
                    // Only mark synced if saveToCloud didn't set an error
                    if (this.cloudSyncStatus !== 'error') {
                        this.cloudSyncStatus = 'synced';
                        this.cloudSyncMsg = 'Loaded from cloud';
                        this.showToast('☁️ Cloud data loaded!', 'success');
                    }
                } else {
                    // First time — push local data to cloud
                    await this.saveToCloud();
                }
            } catch (e) {
                console.warn('[Firestore] Load failed:', e);
                // Retry up to 3 times with exponential backoff
                if (retryCount < 3 && navigator.onLine) {
                    const delay = Math.pow(2, retryCount) * 1500; // 1.5s, 3s, 6s
                    console.log(`[Firestore] Retrying load in ${delay}ms...`);
                    this.cloudSyncMsg = `Retrying in ${Math.round(delay/1000)}s…`;
                    setTimeout(() => this.loadFromCloud(retryCount + 1), delay);
                } else {
                    this.cloudSyncStatus = 'error';
                    const errCode = e.code || '';
                    if (errCode === 'permission-denied') {
                        this.cloudSyncMsg = 'Permission denied';
                    } else if (errCode === 'unavailable' || !navigator.onLine) {
                        this.cloudSyncMsg = 'No internet connection';
                        this.cloudSyncStatus = 'offline';
                    } else {
                        this.cloudSyncMsg = 'Load failed — tap to retry';
                    }
                }
            }
        },

        startRealtimeSync() {
            if (!window._fbDb || !this.firebaseUser) return;
            // Same reasoning as loadFromCloud(): never let cloud data land in
            // memory before the local PIN unlock.
            if (!this.isAuthenticated || !window._secKey) return;
            // Unsubscribe previous listener if any
            if (this._firestoreUnsub) { this._firestoreUnsub(); this._firestoreUnsub = null; }
            const uid = this.firebaseUser.uid;
            const userRef = window._fbDb.collection('users').doc(uid);
            const KEYS = ['transactions', 'trips', 'savings', 'loans', 'lentMoneys', 'subscriptions', 'investments'];

            this._firestoreUnsub = userRef.onSnapshot(async doc => {
                if (!doc.exists) return;
                if (!this.isAuthenticated || !window._secKey) return; // locked meanwhile — ignore
                const cloudData = doc.data();
                // Only apply if cloud is NEWER than local
                const cloudTime = cloudData._syncedAt ? new Date(cloudData._syncedAt).getTime() : 0;
                const localData = this.appData;
                const localTime = localData?._syncedAt ? new Date(localData._syncedAt).getTime() : 0;
                if (cloudTime > localTime + 2000) {
                    delete cloudData._syncedAt;
                    // Load subcollections
                    await Promise.all(KEYS.map(async key => {
                        const snap = await userRef.collection(key).get();
                        cloudData[key] = snap.docs.map(d => d.data());
                    }));
                    // Preserve local receipt images
                    if (localData?.transactions) {
                        const localReceiptMap = {};
                        localData.transactions.forEach(tx => {
                            if (tx.receiptImage) localReceiptMap[tx.id] = tx.receiptImage;
                        });
                        cloudData.transactions = (cloudData.transactions || []).map(tx => ({
                            ...tx,
                            receiptImage: localReceiptMap[tx.id] || tx.receiptImage || null
                        }));
                    }
                    this.appData = this.sanitizeCloudData(cloudData);
                    await this.persistEncrypted();
                    await this.loadReceiptsFromIDB();
                    this.cloudSyncStatus = 'synced';
                    this.cloudSyncMsg = 'Live synced';
                }
            }, err => {
                console.warn('[Firestore] Realtime listener error:', err);
                this.cloudSyncStatus = 'error';
                const errCode = err.code || '';
                if (errCode === 'permission-denied') {
                    this.cloudSyncMsg = 'Permission denied';
                } else if (errCode === 'unavailable' || !navigator.onLine) {
                    this.cloudSyncMsg = 'Offline — will sync when reconnected';
                    this.cloudSyncStatus = 'offline';
                } else {
                    this.cloudSyncMsg = 'Connection lost — retrying…';
                    // Auto-retry realtime listener after 5 seconds
                    if (this._realtimeRetryTimer) clearTimeout(this._realtimeRetryTimer);
                    this._realtimeRetryTimer = setTimeout(() => {
                        if (this.firebaseUser && navigator.onLine) {
                            this.startRealtimeSync();
                        }
                    }, 5000);
                }
            });
        },

        stopRealtimeSync() {
            if (this._firestoreUnsub) { this._firestoreUnsub(); this._firestoreUnsub = null; }
            if (this._realtimeRetryTimer) { clearTimeout(this._realtimeRetryTimer); this._realtimeRetryTimer = null; }
            this.cloudSyncStatus = 'offline';
            this.cloudSyncMsg = '';
        },

        // IndexedDB එකෙන් receipt images transactions වලට merge කරනවා
        async loadReceiptsFromIDB() {
            if (!window._receiptIDB) return;
            try {
                const allReceipts = await window._receiptIDB.getAll();
                if (!allReceipts.length) return;
                const receiptMap = {};
                allReceipts.forEach(r => { receiptMap[r.id] = r.dataUrl; });
                this.appData.transactions = this.appData.transactions.map(tx => {
                    if (!tx.receiptImage && receiptMap[String(tx.id)]) {
                        return { ...tx, receiptImage: receiptMap[String(tx.id)] };
                    }
                    return tx;
                });
            } catch (e) {
                console.warn('[IDB] loadReceiptsFromIDB failed:', e);
            }
        },

        // ====== THEME ======
        toggleTheme() {
            this.appData.settings.theme = this.isLightMode ? 'dark' : 'light';
            this.saveData();
            this.applyTheme();
        },
        applyTheme() {
            const isLight = this.appData.settings.theme === 'light';
            document.body.classList.toggle('light-mode', isLight);
            this.isLightMode = isLight;
            // Update PWA theme-color meta tag
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute('content', isLight ? '#ffffff' : '#0b0e14');
            this.$nextTick(() => this.renderNWChart && this.renderNWChart());
        },

        // ====== SECURITY ======
        async toggleSecurity(type) {
            if (type === 'pin') {
                // PIN can no longer be disabled: it's the only thing the local
                // AES-GCM encryption key is derived from. The checkbox itself
                // is rendered disabled/checked in the template; this handler
                // only exists in case something still calls it programmatically.
                this.showToast(this.t('pin_cannot_disable'), 'info');
                return;
            }
            await this.toggleBiometric();
        },
        // Settings → Biometric Unlock switch. Source of truth is `bioActive`
        // (a wrapped key really exists in the security record), never the
        // synced appData flag.
        async toggleBiometric() {
            if (this.securityBusy) return;
            if (!this.pinEnabled) {
                this.showToast(this.pdfL('Turn on the PIN first to use biometric unlock.', 'Biometric වලට කලින් PIN එක on කරන්න.'), 'info');
                return;
            }
            if (!this.bioActive) {
                this.securityBusy = true;
                try {
                    const ok = await this.registerBiometric();
                    if (ok) {
                        this.bioActive = true;
                        this.appData.settings.bioEnabled = true;
                        this.showToast(this.t('bio_enabled'));
                        this.saveData();
                    }
                } finally { this.securityBusy = false; }
            } else {
                // Turning OFF: destroy the wrapped key so a stolen/borrowed
                // device can't keep using a stale biometric registration.
                const rec = window.SecurityCore.loadRecord();
                if (rec) { rec.bio = null; window.SecurityCore.saveRecord(rec); }
                this.bioActive = false;
                this.appData.settings.bioEnabled = false;
                this.showToast(this.t('bio_disabled'));
                this.saveData();
            }
        },
        async changePIN() {
            const rec = window.SecurityCore.loadRecord();
            if (!rec) return;
            if (this.pinForm.newPin.length < 6 || this.pinForm.newPin !== this.pinForm.confirm) {
                this.showToast(this.t('pin_invalid'), 'error');
                return;
            }
            try {
                const salt = window.SecurityCore.unb64(rec.salt);
                const { verifierB64 } = await window.SecurityCore.derive(this.pinForm.current, salt, rec.iterations);
                if (!window.SecurityCore.timingSafeEqualB64(verifierB64, rec.verifier)) {
                    this.showToast(this.t('pin_incorrect'), 'error');
                    return;
                }

                const newSalt = window.SecurityCore.randomBytes(16);
                const newIter = window.SecurityCore.PBKDF2_ITER;
                const { verifierB64: newVerifier, encBytes: newEncBytes, cryptoKey: newKey } = await window.SecurityCore.derive(this.pinForm.newPin, newSalt, newIter);

                // Re-encrypt receipt images under the new key: decrypt with the
                // OLD key first (still set on _receiptIDB), then re-save under the new one.
                const oldReceipts = window._receiptIDB ? await window._receiptIDB.getAll() : [];
                window._secKey = newKey;
                window._secKeyRawBits = newEncBytes;
                if (window._receiptIDB) {
                    window._receiptIDB.setKey(newKey);
                    for (const r of oldReceipts) { await window._receiptIDB.save(r.id, r.dataUrl); }
                }
                await this.persistEncrypted();

                // Changing the PIN invalidates any existing biometric wrap
                // (it was wrapped around the OLD key) — user must re-enable it.
                window.SecurityCore.saveRecord({
                    v: 1, salt: window.SecurityCore.b64(newSalt), iterations: newIter,
                    pinLen: this.pinForm.newPin.length, verifier: newVerifier,
                    attempts: 0, lockStage: 0, lockUntil: null, bio: null
                });
                if (this.bioActive) {
                    // The old wrap was around the OLD key — re-wrap the new key now.
                    const ok = await this.registerBiometric({ quiet: true });
                    this.bioActive = ok;
                    this.appData.settings.bioEnabled = ok;
                    this.saveData();
                    this.showToast(ok ? this.t('pin_updated')
                        : 'PIN updated. Biometric unlock was reset — please turn it back on.', ok ? 'success' : 'info');
                } else {
                    this.showToast(this.t('pin_updated'));
                }
                this.pinForm = { current: '', newPin: '', confirm: '' };
            } catch (e) {
                console.error('[Security] changePIN failed:', e);
                this.showToast('Something went wrong changing your PIN.', 'error');
            }
        },

        // ====== NAVIGATION ======
        nav(section) {
            this.currentSection = section;
            if (this.$refs.mainScroll) this.$refs.mainScroll.scrollTo(0, 0);
            if (section === 'reports') {
                this.$nextTick(() => this.updateReports());
            }
            if (section === 'converter') {
                this.$nextTick(() => this.fetchLiveRates());
            }
        },

        // ====== LIVE CURRENCY CONVERTER ======
        async fetchLiveRates(force = false) {
            // Cache 30 minutes
            if (!force && this.fxLastFetched && (Date.now() - this.fxLastFetched) < 30 * 60 * 1000 && Object.keys(this.fxRates).length > 0) return;
            this.fxLoading = true;
            this.fxError = '';
            try {
                // Uses jsDelivr CDN mirror of @fawazahmed0/currency-api — free, 170+ currencies, no API key.
                // Pinned to a dated release tag instead of "@latest" so the exact
                // served file can't silently change under us. Update the date tag
                // periodically — see SECURITY_SETUP.md for how to find the newest one.
                const res = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024.11.1/v1/currencies/usd.json');
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const data = await res.json();
                const rates = data.usd; // { eur: 0.92, lkr: 310.5, ... }
                if (!rates || typeof rates !== 'object') throw new Error('Malformed rates response');
                // Normalize to uppercase, and only keep rates that are actually
                // sane finite positive numbers — a malformed/tampered response
                // could otherwise poison every converted amount in the app.
                const normalized = { USD: 1 };
                Object.keys(rates).forEach(k => {
                    const v = rates[k];
                    if (typeof v === 'number' && Number.isFinite(v) && v > 0 && v < 1e9) normalized[k.toUpperCase()] = v;
                });
                this.fxRates = normalized;
                this.fxLastFetched = Date.now();
                // Also update trip exchange rates from live data
                if (this.appData.settings.exchangeRates) {
                    Object.keys(this.appData.settings.exchangeRates).forEach(cur => {
                        if (normalized[cur] && normalized[this.appData.settings.currency]) {
                            // Convert: how much 1 cur = in home currency
                            const rate = normalized[this.appData.settings.currency] / normalized[cur];
                            this.appData.settings.exchangeRates[cur] = parseFloat(rate.toFixed(6));
                        }
                    });
                }
                this.showToast('🌐 Live rates updated!', 'success');
            } catch (e) {
                // Fallback mirror — same pinned dated release, same validation.
                try {
                    const res2 = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@2024.11.1/v1/currencies/usd.json');
                    if (!res2.ok) throw new Error('Fallback failed');
                    const data2 = await res2.json();
                    const rates2 = data2.usd;
                    if (!rates2 || typeof rates2 !== 'object') throw new Error('Malformed rates response');
                    const normalized2 = { USD: 1 };
                    Object.keys(rates2).forEach(k => {
                        const v = rates2[k];
                        if (typeof v === 'number' && Number.isFinite(v) && v > 0 && v < 1e9) normalized2[k.toUpperCase()] = v;
                    });
                    this.fxRates = normalized2;
                    this.fxLastFetched = Date.now();
                    this.showToast('🌐 Live rates updated!', 'success');
                } catch (e2) {
                    this.fxError = 'Could not fetch live rates. Check your internet connection.';
                    this.showToast('⚠️ Rate fetch failed. Try again.', 'error');
                }
            }
            this.fxLoading = false;
        },
        cvSwap() {
            [this.cvFrom, this.cvTo] = [this.cvTo, this.cvFrom];
        },
        cvFmtCurrency(amount, code) {
            try {
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: code, maximumFractionDigits: code === 'JPY' || code === 'KRW' || code === 'IDR' ? 0 : 2 }).format(amount || 0);
            } catch {
                return `${code} ${(amount || 0).toLocaleString('en-US', { maximumFractionDigits: 4 })}`;
            }
        },
        convertAny(amount, from, to) {
            if (!this.fxRates[from] || !this.fxRates[to]) return null;
            return (parseFloat(amount) / this.fxRates[from]) * this.fxRates[to];
        },
        walletBalanceInCurrency(walletId, targetCurrency) {
            const bal = this.walletBalance(walletId);
            return this.convertAny(bal, this.appData.settings.currency, targetCurrency);
        },
        cvFlagOf(code) {
            const c = ALL_CURRENCIES.find(x => x.code === code);
            return c ? c.flag : '🏳';
        },
        cvNameOf(code) {
            const c = ALL_CURRENCIES.find(x => x.code === code);
            return c ? c.name : code;
        },
        fxAgeLabel() {
            if (!this.fxLastFetched) return '';
            const mins = Math.floor((Date.now() - this.fxLastFetched) / 60000);
            if (mins < 1) return 'Just now';
            if (mins < 60) return `${mins}m ago`;
            return `${Math.floor(mins/60)}h ago`;
        },

        // ====== WALLET HELPERS ======
        walletBalance(walletId) {
            return this.walletIncome(walletId) - this.walletExpense(walletId);
        },
        walletIncome(walletId) {
            return this.appData.transactions.filter(tx => tx.walletId == walletId && tx.type === 'income').reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },
        walletExpense(walletId) {
            return this.appData.transactions.filter(tx => tx.walletId == walletId && tx.type === 'expense').reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },
        walletName(walletId) {
            if (!walletId) return '—';
            const w = this.appData.wallets.find(w => w.id == walletId);
            return w ? w.name : '—';
        },

        // ====== LOAN HELPERS ======
        loanRemaining(loan) {
            return Math.max((loan.monthlyInstallment * loan.months) - (loan.paidAmount || 0), 0);
        },
        loanProgress(loan) {
            const total = loan.monthlyInstallment * loan.months;
            if (!total || total <= 0) return 0;
            return ((loan.paidAmount || 0) / total) * 100;
        },
        isLoanPaid(loan) {
            const total = loan.monthlyInstallment * loan.months;
            if (!total || total <= 0) return false;
            return (loan.paidAmount || 0) >= total - 1;
        },
        loanFreeDate(loan) {
            const remaining = loan.months - (loan.paidMonths || 0);
            if (remaining <= 0) return 'Paid!';
            const d = new Date();
            d.setMonth(d.getMonth() + remaining);
            return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        },

        // ====== TRIP HELPERS ======
        tripBudget(trip) {
            const inc = this.appData.transactions.filter(tx => tx.tripId == trip.id && tx.type === 'income').reduce((a, tx) => a + parseFloat(tx.amount), 0);
            return trip.budget + inc;
        },
        tripSpent(trip) {
            return this.appData.transactions.filter(tx => tx.tripId == trip.id && tx.type === 'expense').reduce((a, tx) => a + parseFloat(tx.amount), 0);
        },
        tripLeft(trip) { return this.tripBudget(trip) - this.tripSpent(trip); },
        tripPct(trip) { const b = this.tripBudget(trip); return b > 0 ? (this.tripSpent(trip) / b) * 100 : 0; },
        tripPctClass(trip) {
            const p = this.tripPct(trip);
            return p > 90 ? 'bg-danger' : p > 70 ? 'bg-warning' : 'bg-secondary';
        },

        // ====== SAVING HELPERS ======
        savingSaved(sav) {
            return this.appData.transactions.filter(tx => tx.saveId == sav.id).reduce((acc, tx) => {
                return tx.type === 'income' ? acc + parseFloat(tx.amount) : acc - parseFloat(tx.amount);
            }, 0);
        },
        savingPct(sav) { return sav.target > 0 ? (this.savingSaved(sav) / sav.target) * 100 : 0; },

        // ====== CATEGORY BUDGETS ======
        setCategoryBudget(cat, value) {
            if (!this.appData.settings.categoryBudgets) this.appData.settings.categoryBudgets = {};
            this.appData.settings.categoryBudgets[cat] = parseFloat(value) || 0;
            this.saveData();
        },
        saveBudget() {
            this.saveData();
            this.showToast(this.t('budget_saved'));
        },

        // ====== MODALS ======
        openModal(type) {
            if (type === 'transaction') {
                if (!this.editingTransactionId) {
                    const now = new Date();
                    const pad = n => String(n).padStart(2, '0');
                    this.txForm.date = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
                    this.txForm.time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
                    this.txForm.category = this.appData.categories[0];
                    this.txForm.amount = '';
                    this.txForm.note = '';
                    this.txForm.linkVal = '';
                    this.txForm.walletId = '';
                    this.txForm.isRecurring = false;
                    this.txForm.receiptImage = null;
                    this.txForm.type = 'expense';
                    this.txForm.foreignAmount = '';
                }
            }
            if (type === 'loan' && !this.editingLoanId) {
                this.loanForm = { name: '', type: 'Personal Loan', amount: '', rate: '', months: '' };
            }
            if (type === 'lentMoney' && !this.editingLentId) {
                const now = new Date();
                const pad = n => String(n).padStart(2, '0');
                this.lentForm = { name: '', amount: '', date: `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`, note: '', dueOn: false, dueDate: '', interestOn: false, interestRate: '', interestMode: 'month' };
            }
            this.modals[type] = true;
        },
        closeModal(type) {
            this.modals[type] = false;
            if (type === 'transaction') {
                this.editingTransactionId = null;
                this.txForm = { type: 'expense', date: '', time: '', amount: '', category: this.appData.categories[0], walletId: '', note: '', linkVal: '', isRecurring: false, receiptImage: null, foreignAmount: '' };
            }
            if (type === 'loan') {
                this.editingLoanId = null;
                this.loanForm = { name: '', type: 'Personal Loan', amount: '', rate: '', months: '' };
            }
            if (type === 'lentMoney') {
                this.editingLentId = null;
                this.lentForm = { name: '', amount: '', date: '', note: '', dueOn: false, dueDate: '', interestOn: false, interestRate: '', interestMode: 'month' };
            }
            if (type === 'transfer') {
                this.transferForm = { fromWalletId: '', toWalletId: '', amount: '', note: '' };
            }
            if (type === 'addWallet') {
                this.editingWalletId = null;
                this.walletForm = { name: '', type: 'Cash', color: '#10b981', icon: 'fa-money-bill-wave' };
            }
        },
        async handleCategoryChange() {
            if (this.txForm.category === 'NEW_CAT') {
                const newCat = await uiPrompt(this.t('new_category'), {lang:this.appData.settings.lang});
                if (newCat && newCat.trim()) {
                    this.appData.categories.push(newCat.trim());
                    this.txForm.category = newCat.trim();
                    this.saveData();
                } else {
                    this.txForm.category = this.appData.categories[0];
                }
            }
        },

        // ====== RECEIPT UPLOAD ======
        handleReceiptUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = async () => {
                    const canvas = document.createElement('canvas');
                    const MAX = 600;
                    let { width, height } = img;
                    if (width > MAX) { height = Math.round((height * MAX) / width); width = MAX; }
                    if (height > MAX) { width = Math.round((width * MAX) / height); height = MAX; }
                    canvas.width = width; canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.65);

                    // Firebase Storage upload (logged in users) — URL save කරනවා, base64 නෙමෙයි
                    if (this.firebaseUser && window._fbStorage) {
                        try {
                            this.showToast('⏫ Receipt uploading...', 'info');
                            // (fetch(dataUrl) is blocked by the CSP connect-src, so convert by hand)
                            const blob = (() => {
                                const [head, b64] = dataUrl.split(',');
                                const mime = (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
                                const bin = atob(b64); const bytes = new Uint8Array(bin.length);
                                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                                return new Blob([bytes], { type: mime });
                            })();
                            const path = `receipts/${this.firebaseUser.uid}/${Date.now()}.jpg`;
                            const ref = window._fbStorage.ref(path);
                            await ref.put(blob, { contentType: 'image/jpeg' });
                            const url = await ref.getDownloadURL();
                            this.txForm.receiptImage = url; // ✅ URL store — base64 නෙමෙයි
                            this.showToast('✅ Receipt uploaded!', 'success');
                        } catch (uploadErr) {
                            console.warn('[Storage] Upload failed, using local fallback:', uploadErr);
                            // Fallback: IndexedDB locally save
                            this.txForm.receiptImage = dataUrl;
                        }
                    } else {
                        // Offline / Not logged in — IndexedDB save (saveData() handles it)
                        this.txForm.receiptImage = dataUrl;
                    }
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        },

        // ====== TRANSACTION CRUD ======
        submitTransaction() {
            const { type, amount, category, note, linkVal, walletId, isRecurring, date, time, receiptImage, foreignAmount } = this.txForm;
            const finalDateTime = date && time ? new Date(`${date}T${time}`) : new Date();
            let tripId = null, saveId = null;
            if (linkVal.startsWith('trip-')) tripId = parseInt(linkVal.split('-')[1]);
            if (linkVal.startsWith('sav-')) saveId = parseInt(linkVal.split('-')[1]);

            // Travel mode: handle foreign currency conversion
            let finalAmount = parseFloat(amount);
            let originalAmount = null, originalCurrency = null, txExchangeRate = null;
            const tripCurrency = this.linkedTripCurrency;
            if (tripCurrency && foreignAmount && parseFloat(foreignAmount) > 0) {
                originalAmount = parseFloat(foreignAmount);
                originalCurrency = tripCurrency;
                txExchangeRate = this.tripFxRate(tripCurrency);
                finalAmount = originalAmount * txExchangeRate;
            }

            if (!finalAmount || finalAmount <= 0) { this.showToast('Enter a valid amount.', 'error'); return; }

            if (this.editingTransactionId) {
                const idx = this.appData.transactions.findIndex(tx => tx.id === this.editingTransactionId);
                if (idx !== -1) {
                    this.appData.transactions[idx] = {
                        ...this.appData.transactions[idx],
                        date: finalDateTime.toISOString(), type,
                        amount: finalAmount, category, note, tripId, saveId,
                        walletId: walletId || null, isRecurring, receiptImage,
                        originalAmount, originalCurrency, exchangeRate: txExchangeRate
                    };
                    this.showToast(this.t('tx_updated'));
                }
            } else {
                const currentMonth = `${finalDateTime.getFullYear()}-${String(finalDateTime.getMonth()+1).padStart(2,'0')}`;
                this.appData.transactions.push({
                    id: Date.now(), date: finalDateTime.toISOString(), type, amount: finalAmount,
                    category, note, tripId, saveId, walletId: walletId || null, isRecurring, receiptImage,
                    recurringMonth: isRecurring ? currentMonth : null,
                    originalAmount, originalCurrency, exchangeRate: txExchangeRate
                });
                this.showToast(this.t('tx_saved'));
            }

            this.saveData();
            this.closeModal('transaction');
            this.checkBudgetWarning();
        },
        editTrans(id) {
            const tx = this.appData.transactions.find(t => t.id === id);
            if (!tx) return;
            this.editingTransactionId = id;
            const d = new Date(tx.date);
            const pad = n => String(n).padStart(2, '0');
            this.txForm = {
                type: tx.type,
                date: `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,
                time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
                amount: tx.amount,
                category: tx.category,
                walletId: tx.walletId || '',
                note: tx.note || '',
                linkVal: tx.tripId ? `trip-${tx.tripId}` : tx.saveId ? `sav-${tx.saveId}` : '',
                isRecurring: tx.isRecurring || false,
                receiptImage: tx.receiptImage || null,
                foreignAmount: tx.originalAmount ? String(tx.originalAmount) : ''
            };
            this.modals.transaction = true;
        },
        async deleteTrans(id) {
            if (await uiConfirm(this.t('confirm_del_tx'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('transactions', id, this.t('tx_deleted'));
            }
        },
        checkBudgetWarning() {
            if (this.budgetPct >= 100) {
                this.showToast('⚠️ Budget exceeded!', 'error');
                this.sendLocalNotif('🚨 Budget Exceeded!',
                    `You've used 100%+ of your ${this.formatMoney(this.appData.settings.budget)} monthly budget.`,
                    'budget-alert');
            } else if (this.budgetPct >= 80) {
                this.showToast('⚠️ 80% of budget used!', 'warning');
                this.sendLocalNotif('⚠️ Budget Warning',
                    `You've used ${Math.round(this.budgetPct)}% of your ${this.formatMoney(this.appData.settings.budget)} monthly budget.`,
                    'budget-warn');
            }
        },

        // ── Push / Local Notification helpers ──────────────────
        sendLocalNotif(title, body, tag) {
            if (!this.appData.settings.notifEnabled) return;
            if (!('serviceWorker' in navigator) || !('Notification' in window)) return;
            if (Notification.permission !== 'granted') return;
            navigator.serviceWorker.ready.then(reg => {
                reg.active && reg.active.postMessage({ type: 'LOCAL_NOTIFY', title, body, tag });
            });
        },

        async toggleNotifications() {
            this.saveData();
            if (this.appData.settings.notifEnabled) {
                await this.requestNotifPermission();
            }
        },

        async requestNotifPermission() {
            if (!('Notification' in window)) {
                this.showToast('Notifications not supported in this browser.', 'error');
                this.appData.settings.notifEnabled = false;
                this.saveData();
                return;
            }
            const result = await Notification.requestPermission();
            this.notifPermission = result;
            if (result !== 'granted') {
                this.appData.settings.notifEnabled = false;
                this.saveData();
                this.showToast('Notification permission denied.', 'error');
            } else {
                this.showToast('🔔 Notifications enabled!', 'success');
                this.checkAndNotify();
            }
        },

        checkAndNotify(force = false) {
            if (!this.appData.settings.notifEnabled) return;
            if (!('Notification' in window) || Notification.permission !== 'granted') return;

            const today = new Date();
            const todayDay = today.getDate();
            const loanDueDay = parseInt(this.appData.settings.loanDueDay) || 1;
            const notifKey = `alone_notif_${today.getFullYear()}_${today.getMonth()}`;
            const alreadySent = JSON.parse(localStorage.getItem(notifKey) || '{}');

            // ── Budget alert (80%+) ─────────────────────────────
            if (force || !alreadySent.budget) {
                if (this.budgetPct >= 100) {
                    this.sendLocalNotif(
                        '🚨 Monthly Budget Exceeded!',
                        `You've spent ${this.formatMoney(this.monthExpense)} — that's ${Math.round(this.budgetPct)}% of your ${this.formatMoney(this.appData.settings.budget)} budget.`,
                        'budget-alert'
                    );
                    alreadySent.budget = true;
                    localStorage.setItem(notifKey, JSON.stringify(alreadySent));
                } else if (this.budgetPct >= 80) {
                    this.sendLocalNotif(
                        '⚠️ Budget at 80%!',
                        `You've used ${Math.round(this.budgetPct)}% of your ${this.formatMoney(this.appData.settings.budget)} monthly budget. Only ${this.formatMoney(this.appData.settings.budget - this.monthExpense)} left.`,
                        'budget-warn'
                    );
                    alreadySent.budget = true;
                    localStorage.setItem(notifKey, JSON.stringify(alreadySent));
                }
            }

            // ── Loan due-date reminder (3 days before dueDay) ──
            const daysUntilDue = loanDueDay - todayDay;
            const unpaidLoans = this.appData.loans.filter(l => !this.isLoanPaid(l));
            if (unpaidLoans.length > 0 && (force || !alreadySent.loan)) {
                if (daysUntilDue >= 0 && daysUntilDue <= 3) {
                    const totalDue = unpaidLoans.reduce((s, l) => s + (l.monthlyInstallment || 0), 0);
                    const loanNames = unpaidLoans.map(l => l.name).join(', ');
                    const dayLabel = daysUntilDue === 0 ? 'Today' : daysUntilDue === 1 ? 'Tomorrow' : `In ${daysUntilDue} days`;
                    this.sendLocalNotif(
                        `💳 EMI Due Reminder — ${dayLabel}!`,
                        `${loanNames}: Total ${this.formatMoney(totalDue)} due on day ${loanDueDay}.`,
                        'loan-due'
                    );
                    if (!force) {
                        alreadySent.loan = true;
                        localStorage.setItem(notifKey, JSON.stringify(alreadySent));
                    }
                }
            }

            if (force) {
                this.showToast('🔔 Test notification sent!', 'success');
            }
        },
        quickAdd(type, id) {
            this.openModal('transaction');
            this.txForm.linkVal = `${type}-${id}`;
        },

        // ====== TRANSFER ======
        submitTransfer() {
            const { fromWalletId, toWalletId, amount, note } = this.transferForm;
            if (!fromWalletId || !toWalletId || fromWalletId === toWalletId || !amount) {
                this.showToast('Please fill all transfer fields.', 'error'); return;
            }
            const amt = parseFloat(amount);
            const now = new Date().toISOString();
            const fromWallet = this.appData.wallets.find(w => w.id == fromWalletId);
            const toWallet = this.appData.wallets.find(w => w.id == toWalletId);
            const transferNote = note || `Transfer: ${fromWallet?.name} → ${toWallet?.name}`;

            this.appData.transactions.push({
                id: Date.now(), date: now, type: 'expense', amount: amt,
                category: 'Transfer', note: transferNote, walletId: fromWalletId,
                tripId: null, saveId: null, isRecurring: false, isTransfer: true, receiptImage: null, recurringMonth: null
            });
            this.appData.transactions.push({
                id: Date.now() + 1, date: now, type: 'income', amount: amt,
                category: 'Transfer', note: transferNote, walletId: toWalletId,
                tripId: null, saveId: null, isRecurring: false, isTransfer: true, receiptImage: null, recurringMonth: null
            });

            this.saveData();
            this.closeModal('transfer');
            this.showToast(this.t('transfer_saved'));
        },

        // ====== AUTO-RECURRING ======
        processRecurring() {
            const now = new Date();
            const currentMonth = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

            const recurringTemplates = this.appData.transactions.filter(tx => tx.isRecurring && !tx.isTransfer);

            let addedCount = 0;
            recurringTemplates.forEach(template => {
                if (template.recurringMonth === currentMonth) return;

                const existsForMonth = this.appData.transactions.some(tx =>
                    tx.id !== template.id &&
                    tx.isRecurring &&
                    tx.category === template.category &&
                    tx.type === template.type &&
                    Math.abs(parseFloat(tx.amount) - parseFloat(template.amount)) < 0.01 &&
                    tx.recurringMonth === currentMonth
                );
                if (existsForMonth) {
                    template.recurringMonth = currentMonth;
                    return;
                }

                const originalDate = new Date(template.date);
                const newDay = Math.min(originalDate.getDate(), new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate());
                const newDate = new Date(now.getFullYear(), now.getMonth(), newDay, originalDate.getHours(), originalDate.getMinutes());

                if (newDate > now) return;

                this.appData.transactions.push({
                    id: Date.now() + Math.random(),
                    date: newDate.toISOString(),
                    type: template.type,
                    amount: template.amount,
                    category: template.category,
                    note: (template.note || '') + ' (Auto)',
                    walletId: template.walletId,
                    tripId: template.tripId,
                    saveId: template.saveId,
                    isRecurring: true,
                    isTransfer: false,
                    receiptImage: null,
                    recurringMonth: currentMonth
                });
                template.recurringMonth = currentMonth;
                addedCount++;
            });

            // Update all recurringMonth changes (direct mutation is fine for Vue 3 reactive objects)
            if (addedCount > 0) {
                this.saveData();
                this.showToast(this.t('recurring_added', { count: addedCount }), 'info');
            }
        },

        // ====== TRIP CRUD ======
        submitTrip() {
            if (!this.tripForm.name.trim()) { this.showToast('Trip name required.', 'error'); return; }
            this.appData.trips.push({
                id: Date.now(),
                name: this.tripForm.name,
                budget: parseFloat(this.tripForm.budget) || 0,
                currency: this.tripForm.currency || ''
            });
            this.saveData();
            this.closeModal('trip');
            this.tripForm = { name: '', budget: '', currency: '' };
            this.showToast(this.t('trip_created'));
        },
        async deleteTrip(id) {
            if (await uiConfirm(this.t('confirm_del_trip'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('trips', id, this.t('trip_deleted'));
            }
        },

        // ====== SAVING CRUD ======
        submitSaving() {
            if (!this.savingForm.name.trim()) { this.showToast('Goal name required.', 'error'); return; }
            this.appData.savings.push({ id: Date.now(), name: this.savingForm.name, target: parseFloat(this.savingForm.target) || 0 });
            this.saveData();
            this.closeModal('saving');
            this.savingForm = { name: '', target: '' };
            this.showToast(this.t('goal_created'));
        },
        async deleteSaving(id) {
            if (await uiConfirm(this.t('confirm_del_save'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('savings', id, this.t('goal_deleted'));
            }
        },

        // ====== LOAN CRUD ======
        submitLoan() {
            const amt = parseFloat(this.loanForm.amount);
            const mo = parseFloat(this.loanForm.months);
            if (!this.loanForm.name.trim() || !amt || amt <= 0 || !mo || mo < 1) {
                this.showToast('Please fill all fields correctly.', 'error'); return;
            }
            if (this.editingLoanId) {
                const idx = this.appData.loans.findIndex(l => l.id === this.editingLoanId);
                if (idx !== -1) {
                    this.appData.loans[idx] = {
                        ...this.appData.loans[idx],
                        name: this.loanForm.name,
                        type: this.loanForm.type,
                        amount: parseFloat(this.loanForm.amount),
                        rate: parseFloat(this.loanForm.rate) || 0,
                        months: parseFloat(this.loanForm.months),
                        monthlyInstallment: this.loanCalcEmi,
                    };
                    this.showToast('Debt record updated!');
                }
                this.editingLoanId = null;
            } else {
                this.appData.loans.push({
                    id: Date.now(), name: this.loanForm.name, type: this.loanForm.type,
                    amount: parseFloat(this.loanForm.amount), rate: parseFloat(this.loanForm.rate) || 0,
                    months: parseFloat(this.loanForm.months), monthlyInstallment: this.loanCalcEmi,
                    paidAmount: 0, paidMonths: 0, startDate: new Date().toISOString()
                });
                this.showToast(this.t('loan_added'));
            }
            this.saveData();
            this.closeModal('loan');
            this.loanForm = { name: '', type: 'Personal Loan', amount: '', rate: '', months: '' };
        },
        async payLoanInstallment(id) {
            const loan = this.appData.loans.find(l => l.id === id);
            if (!loan) return;
            return this.openPayModal('loan', loan);
            if (await uiConfirm(this.t('confirm_pay', { amount: this.formatMoney(loan.monthlyInstallment), name: loan.name }), {lang:this.appData.settings.lang})) {
                this.appData.transactions.push({
                    id: Date.now(), date: new Date().toISOString(), type: 'expense',
                    amount: loan.monthlyInstallment, category: 'Loan Repayment',
                    note: `${this.t('installment')}: ${loan.name}`, walletId: null,
                    tripId: null, saveId: null, loanId: loan.id, isRecurring: false, receiptImage: null, recurringMonth: null
                });
                loan.paidAmount += loan.monthlyInstallment;
                loan.paidMonths += 1;
                this.saveData();
                this.showToast(this.t('installment_paid'));
            }
        },
        async deleteLoan(id) {
            if (await uiConfirm(this.t('confirm_del_loan'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('loans', id, this.t('loan_deleted'));
            }
        },

        // ====== PAYMENT HISTORY HELPERS ======
        toggleHistory(key) { this.historyOpen = { ...this.historyOpen, [key]: !this.historyOpen[key] }; },
        nowParts() {
            const n = new Date(), pad = v => String(v).padStart(2, '0');
            return { date: `${n.getFullYear()}-${pad(n.getMonth()+1)}-${pad(n.getDate())}`, time: `${pad(n.getHours())}:${pad(n.getMinutes())}` };
        },
        loanHistory(loan) {
            let list;
            if (Array.isArray(loan.payments)) list = loan.payments;
            else list = (this.appData.transactions || []).filter(t => t.loanId == loan.id).map(t => ({ id: t.id, amount: t.amount, date: t.date }));
            return [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
        },
        lentHistory(l) {
            return [...(l.payments || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
        },
        lentPaidAmount(l) {
            const total = this.lentTotalDue(l);
            if (Array.isArray(l.payments)) return Math.min(l.payments.reduce((a, p) => a + parseFloat(p.amount || 0), 0), total);
            return l.paid ? total : 0;
        },
        lentRemaining(l) { return Math.max(this.lentTotalDue(l) - this.lentPaidAmount(l), 0); },
        lentTotalDue(l) { return (parseFloat(l.amount) || 0) + this.lentInterest(l); },
        lentInterest(l) {
            if (!l || !l.interestOn) return 0;
            if (l.paid && l.frozenInterest != null) return l.frozenInterest;
            const P = parseFloat(l.amount) || 0, r = parseFloat(l.interestRate) || 0;
            if (P <= 0 || r <= 0) return 0;
            const mode = l.interestMode || 'month';
            if (mode === 'flat') return Math.round(P * r) / 100;
            const day = s => { const d = new Date(String(s).length === 10 ? s + 'T00:00:00' : s); d.setHours(0, 0, 0, 0); return d; };
            let end = day(new Date());
            if (l.dueOn && l.dueDate && day(l.dueDate) > end) end = day(l.dueDate);
            const days = Math.max(0, Math.round((end - day(l.date)) / 86400000));
            return Math.round(P * r / 100 * (mode === 'year' ? days / 365 : days / 30.4375) * 100) / 100;
        },
        refreshLentState(l) {
            if (!Array.isArray(l.payments)) return;
            l.paid = false; l.frozenInterest = null;
            if ((parseFloat(l.amount) || 0) > 0 && this.lentRemaining(l) <= 0.009) { l.frozenInterest = this.lentInterest(l); l.paid = true; }
        },
        lentExtra() {
            const f = this.lentForm;
            return { dueOn: !!f.dueOn, dueDate: f.dueOn ? f.dueDate : '', interestOn: !!f.interestOn, interestRate: f.interestOn ? parseFloat(f.interestRate) : 0, interestMode: f.interestMode || 'month' };
        },
        lentRateLabel(l) { return (parseFloat(l.interestRate) || 0) + '% · ' + this.t(l.interestMode === 'flat' ? 'one_time' : l.interestMode === 'year' ? 'per_year' : 'per_month'); },
        lentDueInfo(l) {
            if (!l.dueOn || !l.dueDate) return null;
            const due = new Date(l.dueDate + 'T00:00:00'), td = new Date(); td.setHours(0, 0, 0, 0);
            const label = due.toLocaleDateString((window.__dateLoc || 'en-GB'), { day: '2-digit', month: 'short', year: 'numeric' });
            if (this.lentIsPaid(l)) return { text: this.t('due_on') + ' ' + label, cls: 'text-slate-400 border-slate-700 bg-slate-800/40' };
            const diff = Math.round((due - td) / 86400000);
            const txt = diff < 0 ? this.t('overdue_days', { n: -diff }) : diff === 0 ? this.t('due_today') : this.t('due_in_days', { n: diff });
            return { text: label + ' · ' + txt, cls: diff < 0 ? 'text-danger bg-danger/10 border-danger/30' : diff <= 3 ? 'text-warning bg-warning/10 border-warning/30' : 'text-info bg-info/10 border-info/30' };
        },
        lentIsPaid(l) { return (parseFloat(l.amount) || 0) > 0 && this.lentRemaining(l) <= 0.009; },
        lentPct(l) {
            const t = parseFloat(l.amount) || 0;
            if (!t) return 0;
            return Math.min(100, Math.round((this.lentPaidAmount(l) / t) * 100));
        },
        openPayModal(kind, item) {
            const np = this.nowParts();
            const remaining = kind === 'loan' ? this.loanRemaining(item) : this.lentRemaining(item);
            const def = kind === 'loan' ? Math.min(item.monthlyInstallment, remaining) : remaining;
            this.payForm = { kind, id: item.id, name: item.name, amount: Math.round(def * 100) / 100, date: np.date, time: np.time, note: '', remaining, defaultAmount: Math.round(def * 100) / 100 };
            this.modals.pay = true;
        },
        submitPayment() {
            const f = this.payForm;
            const amt = parseFloat(f.amount);
            if (!amt || amt <= 0) { this.showToast('Enter a valid amount.', 'error'); return; }
            if (amt > f.remaining + 0.009) { this.showToast(this.t('pay_too_much'), 'error'); return; }
            const iso = new Date(`${f.date}T${f.time || '00:00'}:00`).toISOString();
            if (f.kind === 'loan') {
                const loan = this.appData.loans.find(l => l.id === f.id);
                if (!loan) return;
                if (!Array.isArray(loan.payments)) loan.payments = this.loanHistory(loan).map(p => ({ ...p }));
                const txId = Date.now();
                this.appData.transactions.push({
                    id: txId, date: iso, type: 'expense', amount: amt, category: 'Loan Repayment',
                    note: `${this.t('installment')}: ${loan.name}`, walletId: null,
                    tripId: null, saveId: null, loanId: loan.id, isRecurring: false, receiptImage: null, recurringMonth: null
                });
                loan.payments.push({ id: txId, amount: amt, date: iso });
                loan.paidAmount = (loan.paidAmount || 0) + amt;
                loan.paidMonths = Math.min(loan.months, Math.floor((loan.paidAmount / loan.monthlyInstallment) + 1e-6));
            } else {
                const lent = this.appData.lentMoneys.find(l => l.id === f.id);
                if (!lent) return;
                if (!Array.isArray(lent.payments)) {
                    // migrate old "paid" flag -> a single full payment record is NOT invented; keep as is
                    lent.payments = lent.paid ? [{ id: Date.now() - 1, amount: parseFloat(lent.amount), date: lent.date, note: '' }] : [];
                }
                lent.payments.push({ id: Date.now(), amount: amt, date: iso, note: f.note || '' });
                this.refreshLentState(lent);
            }
            this.saveData();
            this.closeModal('pay');
            this.showToast(this.t('payment_saved'));
        },
        async deleteLoanPayment(loan, payId) {
            if (!await uiConfirm(this.t('confirm_del_payment'), {lang:this.appData.settings.lang})) return;
            const pay = (loan.payments || []).find(p => p.id === payId);
            if (!pay) return;
            loan.payments = loan.payments.filter(p => p.id !== payId);
            this.appData.transactions = this.appData.transactions.filter(t => t.id !== payId);
            loan.paidAmount = Math.max((loan.paidAmount || 0) - pay.amount, 0);
            loan.paidMonths = Math.min(loan.months, Math.floor((loan.paidAmount / loan.monthlyInstallment) + 1e-6));
            this.saveData();
            this.showToast(this.t('payment_deleted'), 'error');
        },
        async deleteLentPayment(lent, payId) {
            if (!await uiConfirm(this.t('confirm_del_payment'), {lang:this.appData.settings.lang})) return;
            lent.payments = (lent.payments || []).filter(p => p.id !== payId);
            this.refreshLentState(lent);
            this.saveData();
            this.showToast(this.t('payment_deleted'), 'error');
        },
        editLentMoney(lent) {
            this.editingLentId = lent.id;
            const d = new Date(lent.date), pad = v => String(v).padStart(2, '0');
            this.lentForm = { name: lent.name, amount: lent.amount, date: `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, note: lent.note || '', dueOn: !!lent.dueOn, dueDate: lent.dueDate || '', interestOn: !!lent.interestOn, interestRate: lent.interestRate || '', interestMode: lent.interestMode || 'month' };
            this.modals.lentMoney = true;
        },

        // ====== LENT MONEY CRUD ======
        submitLentMoney() {
            if (!this.appData.lentMoneys) this.appData.lentMoneys = [];
            if (!this.lentForm.name.trim()) { this.showToast('Name is required.', 'error'); return; }
            if (!this.lentForm.amount || parseFloat(this.lentForm.amount) <= 0) { this.showToast('Enter a valid amount.', 'error'); return; }
            if (this.lentForm.dueOn && !this.lentForm.dueDate) { this.showToast(this.t('due_opt_title'), 'error'); return; }
            if (this.lentForm.interestOn && !(parseFloat(this.lentForm.interestRate) > 0)) { this.showToast(this.t('interest_rate'), 'error'); return; }
            const now = new Date();
            const pad = n => String(n).padStart(2, '0');
            const date = this.lentForm.date || `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
            if (this.editingLentId) {
                const l = this.appData.lentMoneys.find(x => x.id === this.editingLentId);
                if (l) {
                    l.name = this.lentForm.name;
                    l.amount = parseFloat(this.lentForm.amount);
                    l.date = new Date(date + 'T12:00:00').toISOString();
                    l.note = this.lentForm.note || '';
                    Object.assign(l, this.lentExtra());
                    if (Array.isArray(l.payments)) this.refreshLentState(l);
                }
                this.editingLentId = null;
                this.showToast('Updated!');
            } else {
                this.appData.lentMoneys.push({
                    id: Date.now(),
                    name: this.lentForm.name,
                    amount: parseFloat(this.lentForm.amount),
                    date: new Date(date + 'T12:00:00').toISOString(),
                    note: this.lentForm.note || '',
                    ...this.lentExtra(),
                    paid: false,
                    payments: [],
                });
                this.showToast(this.t('lent_added'));
            }
            this.saveData();
            this.closeModal('lentMoney');
            this.lentForm = { name: '', amount: '', date: '', note: '', dueOn: false, dueDate: '', interestOn: false, interestRate: '', interestMode: 'month' };
        },
        async markLentPaid(id) {
            if (!await uiConfirm(this.t('confirm_mark_paid'), {lang:this.appData.settings.lang})) return;
            const lent = this.appData.lentMoneys.find(l => l.id === id);
            if (lent) { lent.frozenInterest = this.lentInterest(lent); lent.paid = true; this.saveData(); this.showToast(this.t('lent_marked_paid')); }
        },
        async deleteLentMoney(id) {
            if (!await uiConfirm(this.t('confirm_del_lent'), {danger:true,lang:this.appData.settings.lang})) return;
            this.removeItemWithUndo('lentMoneys', id, this.t('lent_deleted'));
        },

        // ====== REPORTS / CHARTS ======
        updateReports() {
            const range = this.reportRange;
            const walletId = this.reportWalletFilter;
            const now = new Date();
            const filtered = this.appData.transactions.filter(tx => {
                const d = new Date(tx.date);
                let inRange = true;
                if (range === 'this_month') inRange = d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                else if (range === 'last_month') {
                    const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
                    const lastMonthYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
                    inRange = d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
                }
                else if (range === 'last_7') { const p = new Date(); p.setDate(now.getDate() - 7); inRange = d >= p; }
                else if (range === 'last_3m') { const p = new Date(); p.setMonth(now.getMonth() - 3); inRange = d >= p; }
                const inWallet = !walletId || String(tx.walletId) === String(walletId);
                return inRange && inWallet;
            });

            this.reportIncome = filtered.filter(tx => tx.type === 'income').reduce((a, tx) => a + parseFloat(tx.amount), 0);
            this.reportExpense = filtered.filter(tx => tx.type === 'expense').reduce((a, tx) => a + parseFloat(tx.amount), 0);

            this.$nextTick(() => {
                // Pie chart
                const cats = {};
                filtered.filter(tx => tx.type === 'expense' && !tx.isTransfer).forEach(tx => {
                    cats[tx.category] = (cats[tx.category] || 0) + parseFloat(tx.amount);
                });
                const pieCanvas = this.$refs.chartPie;
                if (pieCanvas) {
                    if (this.pieChart) this.pieChart.destroy();
                    this.pieChart = new Chart(pieCanvas.getContext('2d'), {
                        type: 'doughnut',
                        data: { labels: Object.keys(cats), datasets: [{ data: Object.values(cats), backgroundColor: ['#3b82f6','#ef4444','#10b981','#f59e0b','#6366f1','#8b5cf6','#ec4899','#14b8a6','#f97316','#06b6d4'], borderWidth: 0, hoverOffset: 6 }] },
                        options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: (window.innerWidth < 640 ? 'bottom' : 'right'), labels: { color: '#94a3b8', font: { family: 'Outfit', size: 11 }, boxWidth: 12, padding: 12 } } } }
                    });
                }

                // Bar chart
                const barCanvas = this.$refs.chartBar;
                if (barCanvas) {
                    if (this.barChart) this.barChart.destroy();
                    this.barChart = new Chart(barCanvas.getContext('2d'), {
                        type: 'bar',
                        data: { labels: [this.t('income'), this.t('expenses')], datasets: [{ data: [this.reportIncome, this.reportExpense], backgroundColor: ['rgba(16,185,129,0.8)', 'rgba(239,68,68,0.8)'], borderRadius: 8, barThickness: 60 }] },
                        options: { responsive: true, maintainAspectRatio: false, scales: { y: { ticks: { color: '#94a3b8', font: { family: 'Outfit' } }, grid: { color: '#1e293b' } }, x: { ticks: { color: '#94a3b8', font: { family: 'Outfit' } }, grid: { display: false } } }, plugins: { legend: { display: false } } }
                    });
                }

                // Line chart
                const months = [], incomeData = [], expenseData = [];
                for (let i = 5; i >= 0; i--) {
                    const d = new Date(); d.setMonth(now.getMonth() - i);
                    months.push(d.toLocaleDateString((window.__dateLoc || 'en-GB'), { month: 'short', year: '2-digit' }));
                    const inc = this.appData.transactions.filter(tx => {
                        const td = new Date(tx.date);
                        const inWallet = !walletId || String(tx.walletId) === String(walletId);
                        return tx.type === 'income' && td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear() && inWallet;
                    }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
                    const exp = this.appData.transactions.filter(tx => {
                        const td = new Date(tx.date);
                        const inWallet = !walletId || String(tx.walletId) === String(walletId);
                        return tx.type === 'expense' && td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear() && inWallet;
                    }).reduce((a, tx) => a + parseFloat(tx.amount), 0);
                    incomeData.push(inc); expenseData.push(exp);
                }
                const lineCanvas = this.$refs.chartLine;
                if (lineCanvas) {
                    if (this.lineChart) this.lineChart.destroy();
                    this.lineChart = new Chart(lineCanvas.getContext('2d'), {
                        type: 'line',
                        data: {
                            labels: months,
                            datasets: [
                                { label: this.t('income'), data: incomeData, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', tension: 0.4, fill: true, pointBackgroundColor: '#10b981', pointRadius: 4 },
                                { label: this.t('expenses'), data: expenseData, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)', tension: 0.4, fill: true, pointBackgroundColor: '#ef4444', pointRadius: 4 }
                            ]
                        },
                        options: { responsive: true, maintainAspectRatio: false, scales: { y: { ticks: { color: '#94a3b8', font: { family: 'Outfit' } }, grid: { color: '#1e293b' } }, x: { ticks: { color: '#94a3b8', font: { family: 'Outfit' } }, grid: { display: false } } }, plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Outfit' }, boxWidth: 12 } } } }
                    });
                }
            });
        },

        // ====== PDF EXPORT (v2 — professional report) ======
        pdfL(en, si) { const l = this.appData.settings.lang; if (l === 'ar') return PDF_AR[en] || en; return (l === 'si' && si) ? si : en; },
        openPdfOptions() {
            this.pdfOpts.range = this.reportRange || 'this_month';
            this.pdfOpts.walletId = this.reportWalletFilter || '';
            this.modals.pdfOpts = true;
        },
        downloadReportPDF() { this.openPdfOptions(); },
        pdfBounds(range, from, to) {
            const now = new Date();
            const eod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
            switch (range) {
                case 'this_month': return [new Date(now.getFullYear(), now.getMonth(), 1), eod(new Date(now.getFullYear(), now.getMonth() + 1, 0))];
                case 'last_month': return [new Date(now.getFullYear(), now.getMonth() - 1, 1), eod(new Date(now.getFullYear(), now.getMonth(), 0))];
                case 'last_7': { const p = new Date(); p.setDate(now.getDate() - 7); return [p, eod(now)]; }
                case 'last_3m': { const p = new Date(); p.setMonth(now.getMonth() - 3); return [p, eod(now)]; }
                case 'this_year': return [new Date(now.getFullYear(), 0, 1), eod(new Date(now.getFullYear(), 11, 31))];
                case 'custom': return [from ? new Date(from + 'T00:00:00') : null, to ? new Date(to + 'T23:59:59') : null];
                default: return [null, null];
            }
        },
        async buildPdfReport() {
            const o = this.pdfOpts;
            if (o.range === 'custom' && !o.from && !o.to) { this.showToast(this.pdfL('Pick a start or end date', 'දිනයක් තෝරන්න'), 'error'); return; }
            this.pdfBusy = true;
            this.showToast(this.t('generating_pdf'), 'info');
            await new Promise(r => setTimeout(r, 60));
            try {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
                const W = 210, H = 297, M = 14, UW = W - 2 * M, TOP = 22, BOTTOM = H - 16;
                const now = new Date();
                const cur = this.appData.settings.currency || 'USD';
                const C = { navy: [15, 23, 42], blue: [37, 99, 235], green: [22, 163, 74], red: [220, 38, 38], ink: [30, 41, 59], mute: [100, 116, 139], line: [226, 232, 240], soft: [248, 250, 252], band: [241, 245, 249], white: [255, 255, 255] };
                const PAL = [[37, 99, 235], [220, 38, 38], [22, 163, 74], [245, 158, 11], [124, 58, 237], [236, 72, 153], [20, 184, 166], [249, 115, 22], [100, 116, 139]];

                // ── formatters ──
                const fm = v => { try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, currencyDisplay: 'code' }).format(v || 0).replace(/\u00A0/g, ' '); } catch (e) { return cur + ' ' + (v || 0).toFixed(2); } };
                const fs = v => { const a = Math.abs(v); if (a >= 1e6) return (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; if (a >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'k'; return String(Math.round(v)); };
                const fd = d => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                const fdl = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' });
                const ft = d => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
                const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
                const sum = a => a.reduce((s, t) => s + t._a, 0);
                const pct = (a, b) => b > 0 ? (a / b * 100) : 0;

                // ── drawing helpers ──
                const setC = c => doc.setTextColor(c[0], c[1], c[2]);
                const fill = c => doc.setFillColor(c[0], c[1], c[2]);
                const stroke = c => doc.setDrawColor(c[0], c[1], c[2]);
                const needImg = s => /[^\x20-\x7E\xA0-\xFF]/.test(s);
                const txt = (s, x, by, op = {}) => {
                    s = String(s == null ? '' : s);
                    const size = op.size || 8, bold = !!op.bold, color = op.color || C.ink, align = op.align || 'left', maxW = op.maxW;
                    if (needImg(s)) {            // Sinhala / emoji etc. → render through canvas
                        const pxmm = 12, fpx = size * 0.3528 * pxmm;
                        const fam = "'Noto Sans Sinhala','Iskoola Pota','Nirmala UI','Segoe UI Emoji','Apple Color Emoji',sans-serif";
                        const font = (bold ? '700 ' : '400 ') + fpx + 'px ' + fam;
                        const cv = document.createElement('canvas'); let cx = cv.getContext('2d'); cx.font = font;
                        let t = s; const lim = maxW ? maxW * pxmm : 1e9;
                        if (cx.measureText(t).width > lim) { while (t.length > 1 && cx.measureText(t + '…').width > lim) t = t.slice(0, -1); t += '…'; }
                        const w = Math.ceil(cx.measureText(t).width) + 2, h = Math.ceil(fpx * 1.7);
                        cv.width = w; cv.height = h; cx = cv.getContext('2d'); cx.font = font;
                        cx.fillStyle = 'rgb(' + color.join(',') + ')'; cx.fillText(t, 1, fpx * 1.2);
                        const wm = w / pxmm, hm = h / pxmm; let ix = x; if (align === 'right') ix = x - wm; else if (align === 'center') ix = x - wm / 2;
                        doc.addImage(cv.toDataURL('image/png'), 'PNG', ix, by - fpx * 1.2 / pxmm, wm, hm);
                        return wm;
                    }
                    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); setC(color);
                    let t = s;
                    if (maxW && doc.getTextWidth(t) > maxW) { while (t.length > 1 && doc.getTextWidth(t + '...') > maxW) t = t.slice(0, -1); t += '...'; }
                    doc.text(t, x, by, { align });
                    return doc.getTextWidth(t);
                };
                let y = 0;
                const newPage = () => { doc.addPage(); y = TOP; };
                const need = h => { if (y + h > BOTTOM) { newPage(); return true; } return false; };
                const section = (title, sub) => {
                    need(18);
                    fill(C.blue); doc.rect(M, y, 1.6, 6.5, 'F');
                    txt(title, M + 4, y + 5, { size: 11, bold: true, color: C.navy });
                    if (sub) txt(sub, W - M, y + 5, { size: 8, color: C.mute, align: 'right', maxW: 110 });
                    stroke(C.line); doc.setLineWidth(0.25); doc.line(M, y + 8.5, W - M, y + 8.5);
                    y += 13;
                };

                // ── data ──
                const [bs, be] = this.pdfBounds(o.range, o.from, o.to);
                const tx = this.appData.transactions.filter(t => {
                    if (t.type !== 'income' && t.type !== 'expense') return false;
                    const d = new Date(t.date);
                    if (bs && d < bs) return false;
                    if (be && d > be) return false;
                    if (o.walletId && String(t.walletId) !== String(o.walletId)) return false;
                    if (!o.transfers && t.isTransfer) return false;
                    if (o.type !== 'both' && t.type !== o.type) return false;
                    return true;
                }).map(t => Object.assign({}, t, { _d: new Date(t.date), _a: parseFloat(t.amount) || 0 }));
                tx.sort((a, b) => o.order === 'old' ? a._d - b._d : b._d - a._d);
                const incL = tx.filter(t => t.type === 'income'), expL = tx.filter(t => t.type === 'expense');
                const inc = sum(incL), exp = sum(expL), net = inc - exp;
                const prim = o.type === 'income' ? 'income' : 'expense';
                const primL = prim === 'income' ? incL : expL, primTotal = prim === 'income' ? inc : exp;
                const primCol = prim === 'income' ? C.green : C.red;
                const PL = prim === 'income' ? 'Income' : 'Expense';

                const times = tx.map(t => t._d.getTime());
                const minD = times.length ? new Date(Math.min.apply(null, times)) : now;
                const maxD = times.length ? new Date(Math.max.apply(null, times)) : now;
                const s0 = sod(bs || minD);
                let e0 = be ? (be < now ? be : now) : maxD; if (maxD > e0) e0 = maxD; e0 = sod(e0);
                const spanDays = Math.max(1, Math.round((e0 - s0) / 864e5) + 1);
                const rangeNames = { this_month: 'This Month', last_month: 'Last Month', last_7: 'Last 7 Days', last_3m: 'Last 3 Months', this_year: 'This Year', all_time: 'All Time', custom: 'Custom Range' };
                const periodTxt = fd(s0) + '  to  ' + fd(e0);
                const walletLabel = o.walletId ? (this.walletName(o.walletId) || 'Wallet') : 'All Wallets';
                const typeLabel = o.type === 'both' ? 'Income & Expense' : (o.type === 'income' ? 'Income Only' : 'Expense Only');
                const title = o.type === 'both' ? 'Income & Expense Statement' : (o.type === 'income' ? 'Income Report' : 'Expense Report');

                // ════════ HEADER (page 1) ════════
                fill(C.navy); doc.rect(0, 0, W, 50, 'F');
                fill(C.blue); doc.rect(0, 50, W, 2.2, 'F');
                txt('ALONE MANAGEMENT', M, 15, { size: 9, bold: true, color: [96, 165, 250] });
                txt(title, M, 25, { size: 21, bold: true, color: C.white });
                txt('Generated ' + fd(now) + ', ' + ft(now), W - M, 15, { size: 7.5, color: [148, 163, 184], align: 'right' });
                const meta = [['PERIOD', rangeNames[o.range] + '  |  ' + periodTxt, 100], ['WALLET', walletLabel, 46], ['REPORT TYPE', typeLabel, 40]];
                let mx = M;
                meta.forEach(m => { txt(m[0], mx, 35, { size: 6.5, bold: true, color: [100, 116, 139] }); txt(m[1], mx, 41, { size: 8.5, bold: true, color: [226, 232, 240], maxW: m[2] - 4 }); mx += m[2]; });
                y = 60;

                if (!tx.length) {
                    fill(C.soft); stroke(C.line); doc.roundedRect(M, y, UW, 30, 3, 3, 'FD');
                    txt('No transactions found for the selected options.', W / 2, y + 17, { size: 11, bold: true, color: C.mute, align: 'center' });
                    y += 36;
                } else {
                    // ════════ SUMMARY CARDS ════════
                    const days = spanDays, big = primL.slice().sort((a, b) => b._a - a._a)[0];
                    let cards;
                    if (o.type === 'both') cards = [
                        { l: 'Total Income', v: fm(inc), c: C.green, s: incL.length + ' transactions' },
                        { l: 'Total Expenses', v: fm(exp), c: C.red, s: expL.length + ' transactions' },
                        { l: 'Net Balance', v: fm(net), c: net >= 0 ? C.blue : C.red, s: net >= 0 ? 'Surplus' : 'Deficit' },
                        { l: 'Savings Rate', v: inc > 0 ? (net / inc * 100).toFixed(1) + '%' : '-', c: C.navy, s: 'of income kept' }];
                    else cards = [
                        { l: 'Total ' + PL, v: fm(primTotal), c: primCol, s: primL.length + ' transactions' },
                        { l: 'Daily Average', v: fm(primTotal / days), c: C.blue, s: 'over ' + days + ' days' },
                        { l: 'Per Transaction', v: fm(primL.length ? primTotal / primL.length : 0), c: C.navy, s: 'average' },
                        { l: 'Largest ' + PL, v: fm(big ? big._a : 0), c: primCol, s: big ? fd(big._d) : '' }];
                    const g = 4, cw = (UW - g * 3) / 4;
                    cards.forEach((c, i) => {
                        const x = M + i * (cw + g);
                        fill(C.soft); stroke(C.line); doc.setLineWidth(0.3); doc.roundedRect(x, y, cw, 23, 2.5, 2.5, 'FD');
                        fill(c.c); doc.roundedRect(x, y, 1.8, 23, 0.9, 0.9, 'F');
                        txt(c.l.toUpperCase(), x + 5, y + 6.5, { size: 6.5, bold: true, color: C.mute, maxW: cw - 7 });
                        let sz = 11.5; doc.setFont('helvetica', 'bold');
                        while (sz > 6.5) { doc.setFontSize(sz); if (doc.getTextWidth(c.v) <= cw - 7) break; sz -= 0.5; }
                        txt(c.v, x + 5, y + 14.5, { size: sz, bold: true, color: c.c });
                        txt(c.s, x + 5, y + 19.8, { size: 6.5, color: C.mute, maxW: cw - 7 });
                    });
                    y += 29;

                    // ════════ KEY INSIGHTS ════════
                    const catMap = {}; primL.forEach(t => { const k = t.category || 'Uncategorized'; (catMap[k] = catMap[k] || { n: 0, a: 0 }); catMap[k].n++; catMap[k].a += t._a; });
                    const catArr = Object.keys(catMap).map(k => ({ name: k, n: catMap[k].n, a: catMap[k].a })).sort((a, b) => b.a - a.a);
                    const dayMap = {}; primL.forEach(t => { const k = sod(t._d).getTime(); (dayMap[k] = dayMap[k] || { n: 0, a: 0, d: sod(t._d) }); dayMap[k].n++; dayMap[k].a += t._a; });
                    const dayArr = Object.keys(dayMap).map(k => dayMap[k]).sort((a, b) => b.a - a.a);
                    const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], WDF = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                    const wdTot = [0, 0, 0, 0, 0, 0, 0]; primL.forEach(t => { wdTot[t._d.getDay()] += t._a; });
                    const wdMax = wdTot.indexOf(Math.max.apply(null, wdTot));
                    const ins = [];
                    if (catArr[0]) ins.push(['Top ' + PL.toLowerCase() + ' category', catArr[0].name + '  -  ' + fm(catArr[0].a) + ' (' + pct(catArr[0].a, primTotal).toFixed(0) + '%)']);
                    if (dayArr[0]) ins.push(['Highest ' + prim + ' day', fd(dayArr[0].d) + '  -  ' + fm(dayArr[0].a) + ' (' + dayArr[0].n + ' txn' + (dayArr[0].n > 1 ? 's' : '') + ')']);
                    if (big) ins.push(['Largest single ' + prim, fm(big._a) + '  -  ' + (big.category || '') + '  -  ' + fd(big._d) + ', ' + ft(big._d)]);
                    ins.push(['Busiest weekday', WDF[wdMax] + '  -  ' + fm(wdTot[wdMax])]);
                    if (o.type === 'both') { const bi = incL.slice().sort((a, b) => b._a - a._a)[0]; if (bi) ins.push(['Largest income', fm(bi._a) + '  -  ' + (bi.category || '') + '  -  ' + fd(bi._d)]); ins.push(['Spent per day (avg)', fm(exp / spanDays)]); }
                    else { ins.push(['Active days', Object.keys(dayMap).length + ' of ' + spanDays + ' days']); ins.push(['Transactions', primL.length + ' total']); }
                    section('Key Insights');
                    const rows = Math.ceil(ins.length / 2), ih = 6 + rows * 12;
                    need(ih + 4);
                    fill(C.soft); stroke(C.line); doc.setLineWidth(0.3); doc.roundedRect(M, y, UW, ih, 2.5, 2.5, 'FD');
                    const half = UW / 2;
                    ins.forEach((it, i) => {
                        const col = i % 2, r = Math.floor(i / 2), x = M + 5 + col * half, yy = y + 7 + r * 12;
                        txt(it[0].toUpperCase(), x, yy, { size: 6.3, bold: true, color: C.mute });
                        txt(it[1], x, yy + 5, { size: 8.5, bold: true, color: C.ink, maxW: half - 9 });
                    });
                    y += ih + 8;

                    // ════════ CHARTS ════════
                    const sector = (cx, cy, r, a0, a1, col) => {
                        const steps = Math.max(2, Math.ceil((a1 - a0) / 0.06)); const pts = [[cx, cy]];
                        for (let i = 0; i <= steps; i++) { const a = a0 + (a1 - a0) * i / steps; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
                        const segs = []; for (let i = 1; i < pts.length; i++) segs.push([pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]);
                        fill(col); doc.lines(segs, pts[0][0], pts[0][1], [1, 1], 'F', true);
                    };
                    const niceMax = m => { if (m <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(m))), f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
                    const barChart = (x0, y0, w, h, labels, series, cop = {}) => {
                        const padL = 13, padB = 8, padT = cop.legend ? 7 : 3, pw = w - padL - 1, ph = h - padB - padT;
                        const mx = niceMax(Math.max.apply(null, [0].concat.apply([], series.map(s => s.vals))));
                        stroke(C.line); doc.setLineWidth(0.2);
                        for (let i = 0; i <= 4; i++) { const gy = y0 + padT + ph - ph * i / 4; doc.line(x0 + padL, gy, x0 + w, gy); txt(fs(mx * i / 4), x0 + padL - 1.5, gy + 1.1, { size: 6, color: C.mute, align: 'right' }); }
                        const n = labels.length, gw = pw / n, bw = Math.min(8, gw * 0.72 / series.length);
                        const every = Math.max(1, Math.ceil(n / Math.floor(pw / (cop.labW || 8))));
                        labels.forEach((lb, i) => {
                            const gx = x0 + padL + gw * i + gw / 2;
                            series.forEach((s, si) => {
                                const v = s.vals[i]; if (!(v > 0)) return;
                                const bh = Math.max(0.4, ph * v / mx), bx = gx - (bw * series.length) / 2 + si * bw;
                                fill(s.color); doc.rect(bx, y0 + padT + ph - bh, bw - 0.3, bh, 'F');
                                if (cop.valueLabels) txt(fs(v), bx + (bw - 0.3) / 2, y0 + padT + ph - bh - 1, { size: 5.8, color: C.mute, align: 'center' });
                            });
                            if (i % every === 0) txt(lb, gx, y0 + h - 1.5, { size: 6.3, color: C.mute, align: 'center' });
                        });
                        if (cop.legend) { let lx = x0 + w; series.slice().reverse().forEach(s => { const tw = doc.getTextWidth(s.name) + 9; lx -= tw; fill(s.color); doc.rect(lx, y0 + 1.2, 3, 3, 'F'); txt(s.name, lx + 4.5, y0 + 3.7, { size: 7, color: C.ink }); }); }
                    };

                    if (o.charts) {
                        // — Donut + legend —
                        const pList = catArr.slice(0, 7); const rest = catArr.slice(7);
                        if (rest.length) pList.push({ name: 'Other', n: rest.reduce((s, r) => s + r.n, 0), a: rest.reduce((s, r) => s + r.a, 0) });
                        section(PL + ' by Category', 'Share of total ' + prim);
                        need(60);
                        const cx = M + 30, cy = y + 28, R = 26;
                        let a = -Math.PI / 2;
                        pList.forEach((c, i) => { const sw = primTotal > 0 ? (c.a / primTotal) * Math.PI * 2 : 0; if (sw > 0.0001) sector(cx, cy, R, a, a + Math.min(sw, Math.PI * 2 - 0.0001), PAL[i % PAL.length]); a += sw; });
                        fill(C.white); doc.circle(cx, cy, R * 0.58, 'F');
                        txt('TOTAL', cx, cy - 1.5, { size: 6.5, bold: true, color: C.mute, align: 'center' });
                        txt(fs(primTotal), cx, cy + 4.5, { size: 11, bold: true, color: C.navy, align: 'center' });
                        let ly = y + 6; const lx = M + 66;
                        pList.forEach((c, i) => {
                            fill(PAL[i % PAL.length]); doc.roundedRect(lx, ly - 2.8, 3.4, 3.4, 0.8, 0.8, 'F');
                            txt(c.name, lx + 6, ly, { size: 8.5, bold: true, color: C.ink, maxW: 52 });
                            txt(fm(c.a), lx + 100, ly, { size: 8, color: C.ink, align: 'right' });
                            txt(pct(c.a, primTotal).toFixed(1) + '%', lx + 116, ly, { size: 8, bold: true, color: C.mute, align: 'right' });
                            ly += 6.4;
                        });
                        y += 62;

                        // — Trend chart —
                        const gran = spanDays <= 62 ? 'day' : (spanDays <= 1100 ? 'month' : 'year');
                        const keyOf = d => gran === 'day' ? d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate() : (gran === 'month' ? d.getFullYear() + '-' + d.getMonth() : String(d.getFullYear()));
                        const labs = [], keys = [];
                        if (gran === 'day') { for (let d = new Date(s0); d <= e0; d.setDate(d.getDate() + 1)) { labs.push(String(d.getDate())); keys.push(keyOf(d)); } }
                        else if (gran === 'month') { for (let d = new Date(s0.getFullYear(), s0.getMonth(), 1); d <= e0; d.setMonth(d.getMonth() + 1)) { labs.push(d.toLocaleDateString('en-GB', { month: 'short' }) + " '" + String(d.getFullYear()).slice(2)); keys.push(keyOf(d)); } }
                        else { for (let yr = s0.getFullYear(); yr <= e0.getFullYear(); yr++) { labs.push(String(yr)); keys.push(String(yr)); } }
                        const agg = list => { const m = {}; list.forEach(t => { const k = keyOf(t._d); m[k] = (m[k] || 0) + t._a; }); return keys.map(k => m[k] || 0); };
                        const series = [];
                        if (o.type !== 'expense') series.push({ name: 'Income', color: C.green, vals: agg(incL) });
                        if (o.type !== 'income') series.push({ name: 'Expense', color: C.red, vals: agg(expL) });
                        section(gran === 'day' ? 'Daily Cash Flow' : (gran === 'month' ? 'Monthly Cash Flow' : 'Yearly Cash Flow'), gran === 'day' ? 'x-axis: day of month' : '');
                        need(62);
                        barChart(M, y, UW, 56, labs, series, { legend: series.length > 1, labW: gran === 'day' ? 6 : 12 });
                        y += 62;

                        // — Weekday + time-of-day —
                        section(PL + ' Patterns', 'When the money moved');
                        need(58);
                        const wdOrder = [1, 2, 3, 4, 5, 6, 0];
                        const hw = (UW - 6) / 2;
                        txt('BY WEEKDAY', M, y + 1, { size: 6.5, bold: true, color: C.mute });
                        barChart(M, y + 2, hw, 50, wdOrder.map(i => WD[i]), [{ name: PL, color: primCol, vals: wdOrder.map(i => wdTot[i]) }], { valueLabels: true, labW: 7 });
                        const tod = [0, 0, 0, 0]; primL.forEach(t => { const h = t._d.getHours(); tod[h >= 5 && h < 12 ? 0 : h >= 12 && h < 17 ? 1 : h >= 17 && h < 21 ? 2 : 3] += t._a; });
                        txt('BY TIME OF DAY', M + hw + 6, y + 1, { size: 6.5, bold: true, color: C.mute });
                        barChart(M + hw + 6, y + 2, hw, 50, ['Morning', 'Afternoon', 'Evening', 'Night'], [{ name: PL, color: C.blue, vals: tod }], { valueLabels: true, labW: 14 });
                        y += 58;
                    }

                    // ════════ GENERIC TABLE ════════
                    const table = (cols, rowsData, extraHead) => {
                        const rh = 7, hh = 7.5, tw = cols.reduce((s, c) => s + c.w, 0);
                        const head = () => {
                            fill(C.navy); doc.rect(M, y, tw, hh, 'F'); let x = M;
                            cols.forEach(c => { const al = c.a || 'left'; txt(c.h.toUpperCase(), al === 'right' ? x + c.w - 2.5 : al === 'center' ? x + c.w / 2 : x + 2.5, y + 5, { size: 6.8, bold: true, color: C.white, align: al }); x += c.w; });
                            y += hh;
                        };
                        need(hh + rh * 2); head();
                        rowsData.forEach((r, ri) => {
                            if (need(rh + 1)) head();
                            if (ri % 2 === 1) { fill(C.soft); doc.rect(M, y, tw, rh, 'F'); }
                            let x = M;
                            cols.forEach((c, ci) => {
                                const cell = r[ci], al = c.a || 'left'; const tt = (cell && typeof cell === 'object') ? cell.t : cell;
                                const col = (cell && cell.c) || C.ink, bd = !!(cell && cell.b);
                                if (cell && cell.bar !== undefined) {
                                    const bw = c.w - 22; fill(C.band); doc.roundedRect(x + 2.5, y + 2.4, bw, 2.4, 1.2, 1.2, 'F'); fill(cell.c); if (cell.bar > 0.2) doc.roundedRect(x + 2.5, y + 2.4, Math.max(1.2, bw * cell.bar / 100), 2.4, 1.2, 1.2, 'F');
                                    txt(tt, x + c.w - 2.5, y + 4.8, { size: 7.5, bold: true, color: C.mute, align: 'right' });
                                } else txt(tt, al === 'right' ? x + c.w - 2.5 : al === 'center' ? x + c.w / 2 : x + 2.5, y + 4.8, { size: 7.8, color: col, bold: bd, align: al, maxW: c.w - 5 });
                                x += c.w;
                            });
                            stroke(C.line); doc.setLineWidth(0.15); doc.line(M, y + rh, M + tw, y + rh);
                            y += rh;
                        });
                        y += 7;
                    };

                    // ════════ CATEGORY BREAKDOWN ════════
                    if (o.categories) {
                        const mk = (list, total, col, label) => {
                            const m = {}; list.forEach(t => { const k = t.category || 'Uncategorized'; (m[k] = m[k] || { n: 0, a: 0 }); m[k].n++; m[k].a += t._a; });
                            const arr = Object.keys(m).map(k => ({ k, n: m[k].n, a: m[k].a })).sort((a, b) => b.a - a.a);
                            if (!arr.length) return;
                            section(label + ' Breakdown', arr.length + ' categories');
                            table([{ h: 'Category', w: 62 }, { h: 'Txns', w: 18, a: 'center' }, { h: 'Amount', w: 42, a: 'right' }, { h: 'Share', w: 60 }],
                                arr.map(r => [{ t: r.k, b: true }, r.n, { t: fm(r.a), c: col, b: true }, { t: pct(r.a, total).toFixed(1) + '%', bar: pct(r.a, total), c: col }]));
                        };
                        if (o.type !== 'income') mk(expL, exp, C.red, 'Expense');
                        if (o.type !== 'expense') mk(incL, inc, C.green, 'Income');
                    }

                    // ════════ WALLET SUMMARY ════════
                    if (!o.walletId) {
                        const wm = {}; tx.forEach(t => { const k = this.walletName(t.walletId); (wm[k] = wm[k] || { n: 0, i: 0, e: 0 }); wm[k].n++; if (t.type === 'income') wm[k].i += t._a; else wm[k].e += t._a; });
                        const wk = Object.keys(wm);
                        if (wk.length > 1) {
                            section('Wallet Summary', wk.length + ' wallets');
                            const cols = [{ h: 'Wallet', w: 60 }, { h: 'Txns', w: 18, a: 'center' }];
                            if (o.type !== 'expense') cols.push({ h: 'Income', w: 34, a: 'right' });
                            if (o.type !== 'income') cols.push({ h: 'Expense', w: 34, a: 'right' });
                            if (o.type === 'both') cols.push({ h: 'Net', w: 36, a: 'right' });
                            const tot = cols.reduce((s, c) => s + c.w, 0); cols[0].w += UW - tot;
                            table(cols, wk.map(k => { const r = [{ t: k, b: true }, wm[k].n]; if (o.type !== 'expense') r.push({ t: fm(wm[k].i), c: C.green }); if (o.type !== 'income') r.push({ t: fm(wm[k].e), c: C.red }); if (o.type === 'both') r.push({ t: fm(wm[k].i - wm[k].e), b: true, c: (wm[k].i - wm[k].e) >= 0 ? C.blue : C.red }); return r; }));
                        }
                    }

                    // ════════ TRANSACTION DETAILS (grouped by day) ════════
                    if (o.details) {
                        const details = (list, kind) => {
                            if (!list.length) return;
                            const col = kind === 'income' ? C.green : C.red, total = sum(list);
                            doc.addPage(); y = TOP;
                            section((kind === 'income' ? 'Income' : 'Expense') + ' Details', list.length + ' transactions  |  ' + fm(total));
                            const cols = [{ h: 'Time', w: 20 }, { h: 'Category', w: 36 }, { h: 'Wallet', w: 30 }, { h: 'Description / Note', w: 62 }, { h: 'Amount', w: 34, a: 'right' }];
                            const head = () => { fill(C.navy); doc.rect(M, y, UW, 7, 'F'); let x = M; cols.forEach(c => { txt(c.h.toUpperCase(), c.a === 'right' ? x + c.w - 2.5 : x + 2.5, y + 4.8, { size: 6.6, bold: true, color: C.white, align: c.a || 'left' }); x += c.w; }); y += 7; };
                            head();
                            const groups = []; const idx = {};
                            list.forEach(t => { const k = sod(t._d).getTime(); if (idx[k] === undefined) { idx[k] = groups.length; groups.push({ d: sod(t._d), items: [] }); } groups[idx[k]].items.push(t); });
                            groups.forEach(gp => {
                                if (need(7.5 + 7 * 2)) head();
                                fill(C.band); doc.rect(M, y, UW, 7, 'F'); fill(col); doc.rect(M, y, 1.4, 7, 'F');
                                txt(fdl(gp.d), M + 4, y + 4.8, { size: 8, bold: true, color: C.navy });
                                txt(gp.items.length + ' txn' + (gp.items.length > 1 ? 's' : '') + '  |  ' + fm(sum(gp.items)), W - M - 2.5, y + 4.8, { size: 7.8, bold: true, color: col, align: 'right' });
                                y += 7;
                                gp.items.forEach(t => {
                                    if (need(7.2)) head();
                                    let x = M;
                                    const vals = [ft(t._d), t.category || '-', this.walletName(t.walletId) || '-', (t.note || '').trim() || '-', fm(t._a)];
                                    cols.forEach((c, ci) => {
                                        const isAmt = ci === 4;
                                        txt(vals[ci], isAmt ? x + c.w - 2.5 : x + 2.5, y + 4.9, { size: 7.8, color: isAmt ? col : (ci === 0 ? C.mute : C.ink), bold: isAmt || ci === 1, align: c.a || 'left', maxW: c.w - 5 });
                                        x += c.w;
                                    });
                                    stroke(C.line); doc.setLineWidth(0.15); doc.line(M, y + 7.2, W - M, y + 7.2);
                                    y += 7.2;
                                });
                            });
                            y += 6;
                        };
                        if (o.type !== 'income') details(expL, 'expense');
                        if (o.type !== 'expense') details(incL, 'income');
                    }

                    // ════════ GRAND TOTAL ════════
                    need(26);
                    fill(C.navy); doc.roundedRect(M, y, UW, 20, 3, 3, 'F');
                    const tcols = o.type === 'both' ? [['TOTAL INCOME', fm(inc), [74, 222, 128]], ['TOTAL EXPENSES', fm(exp), [248, 113, 113]], ['NET BALANCE', fm(net), net >= 0 ? [96, 165, 250] : [248, 113, 113]]] : [['TOTAL ' + PL.toUpperCase(), fm(primTotal), prim === 'income' ? [74, 222, 128] : [248, 113, 113]], ['TRANSACTIONS', String(primL.length), [226, 232, 240]]];
                    const tw3 = UW / tcols.length;
                    tcols.forEach((c, i) => { const cx = M + tw3 * i + tw3 / 2; txt(c[0], cx, y + 7, { size: 6.5, bold: true, color: [148, 163, 184], align: 'center' }); txt(c[1], cx, y + 14.5, { size: 12.5, bold: true, color: c[2], align: 'center', maxW: tw3 - 6 }); });
                    y += 26;
                    if (!o.transfers) txt('Note: transfers between your own wallets are excluded from all totals.', M, y, { size: 6.8, color: C.mute });
                }

                // ════════ HEADERS / FOOTERS on every page ════════
                const pages = doc.internal.getNumberOfPages();
                for (let p = 1; p <= pages; p++) {
                    doc.setPage(p);
                    if (p > 1) {
                        fill(C.blue); doc.rect(0, 0, W, 1.6, 'F');
                        txt('ALONE MANAGEMENT', M, 9, { size: 7.5, bold: true, color: C.blue });
                        txt(title + '  |  ' + periodTxt, W - M, 9, { size: 7.2, color: C.mute, align: 'right' });
                        stroke(C.line); doc.setLineWidth(0.25); doc.line(M, 12.5, W - M, 12.5);
                    }
                    stroke(C.line); doc.setLineWidth(0.25); doc.line(M, H - 11, W - M, H - 11);
                    txt('Alone Management Pro V5  |  Confidential financial statement', M, H - 6.5, { size: 7, color: C.mute });
                    txt('Page ' + p + ' of ' + pages, W - M, H - 6.5, { size: 7, color: C.mute, align: 'right' });
                }

                const pdfFilename = 'AloneMgt_' + (o.type === 'both' ? 'Statement' : o.type === 'income' ? 'Income' : 'Expense') + '_Report_' + now.toISOString().slice(0, 10) + '.pdf';
                const pdfBuffer = doc.output('arraybuffer');
                const res = await this.saveOrShareFile({
                    filename: pdfFilename,
                    arrayBuffer: pdfBuffer,
                    mimeType: 'application/pdf',
                    title: 'Alone Management Pro — PDF Report',
                    dialogTitle: 'Save or Share PDF Report'
                });
                this.modals.pdfOpts = false;
                if (res.canceled) {
                    this.showToast(this.pdfL('PDF generated — sharing canceled.', 'PDF සැකසුණා — බෙදාගැනීම අවලංගු කළා.'), 'info');
                } else {
                    this.showToast(this.t('pdf_success'), 'success');
                }
            } catch (e) {
                console.error(e);
                this.showToast('PDF export error: ' + (e.message || 'Unknown error'), 'error');
            } finally {
                this.pdfBusy = false;
            }
        },

        // ====== DATA MANAGEMENT ======
        _isNativeCapacitor() {
            const cap = window.Capacitor;
            return !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
        },
        _arrayBufferToBase64(buf) {
            const bytes = new Uint8Array(buf);
            let binary = '';
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
            }
            return btoa(binary);
        },
        // Unified export helper: uses Capacitor Filesystem + Share on Android/iOS
        // (WebView <a download> + blob URLs are unreliable on Android), and falls
        // back to standard Blob + ObjectURL download on desktop/web browsers.
        async saveOrShareFile({ filename, text = null, arrayBuffer = null, mimeType = 'application/octet-stream', title = '', dialogTitle = '', silent = false }) {
            if (!filename) throw new Error('Missing export filename.');
            if (text == null && !arrayBuffer) throw new Error('No export content generated.');

            if (this._isNativeCapacitor()) {
                const cap = window.Capacitor;
                const Filesystem = cap.Plugins && cap.Plugins.Filesystem;
                const Share = cap.Plugins && cap.Plugins.Share;
                if (!Filesystem || typeof Filesystem.writeFile !== 'function') {
                    throw new Error('Native Filesystem plugin is not available.');
                }

                const payload = text != null ? text : this._arrayBufferToBase64(arrayBuffer);
                const writeOpts = {
                    path: (silent ? 'backups/' : 'exports/') + filename,
                    data: payload,
                    directory: silent ? 'DATA' : 'CACHE',
                    recursive: true
                };
                if (text != null) writeOpts.encoding = 'utf8';

                const writeRes = await Filesystem.writeFile(writeOpts);
                if (!writeRes || !writeRes.uri) {
                    throw new Error('Device storage did not return a file URI.');
                }

                if (silent) {
                    return { ok: true, mode: 'native-silent', uri: writeRes.uri };
                }

                if (Share && typeof Share.share === 'function') {
                    try {
                        await Share.share({
                            title: title || filename,
                            files: [writeRes.uri],
                            dialogTitle: dialogTitle || title || 'Save or Share File'
                        });
                        return { ok: true, mode: 'native-share', uri: writeRes.uri };
                    } catch (err) {
                        const msg = String((err && err.message) || err || '');
                        if (msg.toLowerCase().includes('cancel')) {
                            return { ok: false, canceled: true, uri: writeRes.uri };
                        }
                        throw new Error('Could not open Android share sheet: ' + msg);
                    }
                }
                return { ok: true, mode: 'native-file', uri: writeRes.uri };
            }

            // Browser / PWA / Electron fallback
            const blob = new Blob([text != null ? text : arrayBuffer], { type: mimeType });
            const url = URL.createObjectURL(blob);
            try {
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                a.style.display = 'none';
                document.body.appendChild(a);
                a.click();
                a.remove();
            } finally {
                setTimeout(() => URL.revokeObjectURL(url), 3000);
            }
            return { ok: true, mode: 'web' };
        },
        // CSV cells starting with = + - @ (optionally after whitespace, a tab
        // or a CR) are "formula injection": Excel/Sheets runs them as a
        // formula when the file is opened, which is how exported CSVs get
        // used to smuggle in data-exfiltration or DDE-exploit payloads. A
        // leading single quote neutralizes that while keeping the text readable.
        csvSafe(v) {
            let s = String(v == null ? '' : v);
            if (/^[\s\t\r]*[=+\-@]/.test(s)) s = "'" + s;
            return `"${s.replace(/"/g, '""')}"`;
        },
        async exportData() {
            if (this.exportBusy) return;
            if (!this.appData.transactions || this.appData.transactions.length === 0) {
                this.showToast('No transactions available to export.', 'warning');
                return;
            }
            this.exportBusy = true;
            try {
                const esc = v => this.csvSafe(v);
                let csv = 'Date,Type,Category,Amount,Wallet,Note\n';
                this.appData.transactions.forEach(tx => {
                    csv += `${esc(new Date(tx.date).toLocaleDateString())},${esc(tx.type)},${esc(tx.category)},${esc(tx.amount)},${esc(this.walletName(tx.walletId))},${esc(tx.note)}\n`;
                });
                const filename = `AloneMgt_Data_${new Date().toISOString().slice(0,10)}.csv`;
                const res = await this.saveOrShareFile({
                    filename,
                    text: csv,
                    mimeType: 'text/csv;charset=utf-8',
                    title: 'Alone Management Pro — CSV Export',
                    dialogTitle: 'Save or Share CSV'
                });
                if (res.canceled) {
                    this.showToast('CSV export canceled.', 'info');
                } else {
                    this.showToast('📄 CSV exported successfully!', 'success');
                }
            } catch (err) {
                console.error('[Export CSV] failed:', err);
                this.showToast('CSV export failed: ' + (err?.message || 'Please try again.'), 'error');
            } finally {
                this.exportBusy = false;
            }
        },
        async exportJSON(opts = {}) {
            if (this.exportBusy && !opts.silent) return;
            // appData itself never contains the PIN hash/salt or bioCredentialId
            // any more (see SecurityCore) — so this export can never leak them.
            if (!opts.silent) this.exportBusy = true;
            try {
                const filename = `AloneMgt_Backup_${new Date().toISOString().slice(0,10)}.json`;
                const jsonStr = JSON.stringify(this.appData);
                const res = await this.saveOrShareFile({
                    filename,
                    text: jsonStr,
                    mimeType: 'application/json',
                    title: 'Alone Management Pro — JSON Backup',
                    dialogTitle: 'Save or Share Backup',
                    silent: !!opts.silent
                });
                if (res.canceled) {
                    this.showToast('Backup share canceled — save your JSON file somewhere safe.', 'info');
                    return;
                }
                this.appData.settings.lastBackup = new Date().toISOString();
                this.appData.settings.backupSnoozeUntil = null;
                this.saveData();
                if (res.mode === 'native-silent') {
                    this.showToast('💾 Auto-backup saved on device. Use Backup JSON to export a copy.', 'info');
                } else {
                    this.showToast('💾 Backup ready / saved!', 'success');
                }
            } catch (err) {
                console.error('[Export JSON] failed:', err);
                this.showToast('Backup export failed: ' + (err?.message || 'Please try again.'), 'error');
            } finally {
                if (!opts.silent) this.exportBusy = false;
            }
        },

        // Wallet/subscription colors ultimately land in a Vue :style binding
        // (e.g. `:style="{ background: wallet.color }"`). Vue sets that through
        // the CSSOM (el.style.background = value), which can't execute script —
        // but an unvalidated string could still be used to inject stray CSS or
        // simply break rendering, especially once colors can come from a JSON
        // import or old cloud data. Only a plain hex color or rgb()/hsl() call
        // is accepted; anything else falls back to the app's default purple.
        safeColor(c) {
            const s = String(c || '').trim();
            if (/^#[0-9A-Fa-f]{3,8}$/.test(s)) return s;
            if (/^(rgb|rgba|hsl|hsla)\([0-9.,%\s]+\)$/i.test(s)) return s;
            return '#8b5cf6';
        },
        // ---- Strict allow-list validation for an imported JSON backup ----
        _isPlainObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); },
        _safeNum(v, def = 0) { return (typeof v === 'number' && Number.isFinite(v)) ? v : def; },
        _safeStr(v, maxLen = 500) { return (typeof v === 'string') ? v.slice(0, maxLen) : ''; },
        // Only a data: image URI, or a URL that actually points at THIS app's
        // own Firebase Storage bucket, is accepted as a receipt image. Anything
        // else (a random http(s) URL, javascript:, etc.) is dropped — this is
        // what stops an imported file from pointing receipts at an attacker's
        // tracking pixel or injecting a non-image resource.
        _safeReceiptUrl(v) {
            if (typeof v !== 'string') return null;
            if (v.startsWith('data:image/')) return v.slice(0, 8 * 1024 * 1024);
            try {
                const u = new URL(v);
                if (u.protocol === 'https:' && u.hostname === 'firebasestorage.googleapis.com' && u.pathname.includes('/b/alone-management.firebasestorage.app/')) return v;
            } catch (e) { /* not a URL at all */ }
            return null;
        },
        validateImportedData(raw) {
            if (!this._isPlainObj(raw)) throw new Error('Backup file is not a valid object');
            const ALLOWED_CURRENCIES = new Set(ALL_CURRENCIES.map(c => c.code));
            const ALLOWED_LANGS = new Set(['en', 'si', 'ta', 'hi', 'ar']);

            const txArr = Array.isArray(raw.transactions) ? raw.transactions : [];
            if (txArr.length > 200000) throw new Error('Too many transactions in backup file');
            const transactions = txArr.filter(tx => this._isPlainObj(tx)).map(tx => ({
                id: this._safeNum(tx.id, Date.now() + Math.random()),
                date: this._safeStr(tx.date, 40),
                type: (tx.type === 'income' || tx.type === 'expense') ? tx.type : 'expense',
                category: this._safeStr(tx.category, 60),
                amount: Math.max(0, this._safeNum(tx.amount, 0)),
                note: this._safeStr(tx.note, 300),
                tripId: tx.tripId == null ? null : this._safeNum(tx.tripId, null),
                saveId: tx.saveId == null ? null : this._safeNum(tx.saveId, null),
                walletId: this._safeStr(tx.walletId, 60),
                isRecurring: !!tx.isRecurring,
                receiptImage: this._safeReceiptUrl(tx.receiptImage),
                recurringMonth: tx.recurringMonth == null ? null : this._safeStr(tx.recurringMonth, 10)
            }));

            const safeArray = (arr, maxLen) => (Array.isArray(arr) ? arr.slice(0, maxLen).filter(x => this._isPlainObj(x)) : []);
            const out = {
                transactions,
                trips: safeArray(raw.trips, 20000),
                savings: safeArray(raw.savings, 20000),
                loans: safeArray(raw.loans, 20000),
                lentMoneys: safeArray(raw.lentMoneys, 20000),
                // color fields are re-validated here too — they end up in a
                // Vue :style binding, see safeColor() for why.
                subscriptions: safeArray(raw.subscriptions, 5000).map(s => ({ ...s, color: this.safeColor(s.color) })),
                investments: safeArray(raw.investments, 20000).map(inv => ({ ...inv, ticker: inv.ticker ? (this.sanitizeTicker(inv.ticker) || '') : '' })),
                categories: safeArray(raw.categories, 500),
                wallets: safeArray(raw.wallets, 200).map(w => ({ ...w, color: this.safeColor(w.color) })),
                settings: {}
            };
            if (!out.categories.length) out.categories = [...DEFAULT_CATEGORIES];
            if (!out.wallets.length) out.wallets = JSON.parse(JSON.stringify(DEFAULT_WALLETS));

            const s = this._isPlainObj(raw.settings) ? raw.settings : {};
            out.settings = {
                currency: ALLOWED_CURRENCIES.has(s.currency) ? s.currency : 'LKR',
                budget: Math.max(0, this._safeNum(s.budget, 50000)),
                // Security-sensitive fields are NEVER imported from a file —
                // only the user's own PIN entry can ever set these.
                bioEnabled: false,
                theme: (s.theme === 'light' || s.theme === 'dark') ? s.theme : 'dark',
                lang: ALLOWED_LANGS.has(s.lang) ? s.lang : 'en',
                categoryBudgets: this._isPlainObj(s.categoryBudgets) ? s.categoryBudgets : {},
                notifEnabled: !!s.notifEnabled,
                loanDueDay: Math.min(28, Math.max(1, this._safeNum(s.loanDueDay, 1))),
                exchangeRates: this._isPlainObj(s.exchangeRates) ? s.exchangeRates : {},
                lastBackup: this._safeStr(s.lastBackup, 40) || null,
                backupReminderOn: s.backupReminderOn !== false,
                backupReminderDays: Math.max(1, this._safeNum(s.backupReminderDays, 7)),
                backupSnoozeUntil: this._safeStr(s.backupSnoozeUntil, 40) || null,
                autoBackup: !!s.autoBackup,
                emergencyMonths: Math.max(1, this._safeNum(s.emergencyMonths, 6)),
                netWorthHistory: Array.isArray(s.netWorthHistory) ? s.netWorthHistory.slice(0, 2000) : []
            };
            return out;
        },
        importData() {
            if (this.restoreBusy) return;
            const input = this.$refs.importFile;
            const file = input?.files?.[0];
            if (!file) { this.showToast('Please select a JSON backup file first.', 'error'); return; }
            if (file.size > 25 * 1024 * 1024) {
                if (input) input.value = '';
                this.showToast('Backup file is too large (max 25 MB).', 'error');
                return;
            }
            this.restoreBusy = true;
            const reader = new FileReader();
            reader.onerror = () => {
                this.restoreBusy = false;
                if (input) input.value = '';
                this.showToast('Could not read the selected file. Try moving it to local storage and selecting again.', 'error');
            };
            reader.onload = async (e) => {
                try {
                    const raw = JSON.parse(String(e.target.result || ''));
                    if (!raw || !Array.isArray(raw.transactions) || !this._isPlainObj(raw.settings)) {
                        this.showToast(this.t('invalid_file'), 'error');
                        return;
                    }
                    const safe = this.validateImportedData(raw);
                    this.appData = safe;
                    await this.persistEncrypted();
                    if (input) input.value = '';
                    this.showToast(this.t('restored_success'), 'success');
                    setTimeout(() => location.reload(), 1500);
                } catch (err) {
                    console.warn('[Import] rejected invalid/unsafe backup file:', err);
                    if (input) input.value = '';
                    this.showToast(this.t('invalid_file'), 'error');
                } finally {
                    this.restoreBusy = false;
                }
            };
            reader.readAsText(file);
        },
        // ====== BACKUP REMINDER ======
        snoozeBackup() {
            this.appData.settings.backupSnoozeUntil = new Date(Date.now() + 86400000).toISOString();
            this.saveData();
            this.showToast('Okay — I will remind you tomorrow.', 'info');
        },
        checkBackupDue() {
            if (!this.backupDue || this._backupChecked) return;
            this._backupChecked = true;
            if (this.appData.settings.autoBackup) { this.exportJSON({ silent: true }); return; }
            const msg = this.backupDaysAgo === null ? "You haven't backed up your data yet." : `Your last backup was ${this.backupDaysAgo} days ago.`;
            this.sendLocalNotif('💾 Backup reminder', msg, 'backup-due');
        },

        // ====== TRANSACTION FILTERS ======
        clearTxFilters() {
            this.searchTx = ''; this.filterStart = ''; this.filterEnd = '';
            this.filterCategory = ''; this.filterWallet = ''; this.filterType = ''; this.filterMin = ''; this.filterMax = '';
        },

        // ====== NET WORTH TREND ======
        snapshotNetWorth() {
            if (!this.isAuthenticated) return;
            const st = this.appData.settings;
            if (!Array.isArray(st.netWorthHistory)) st.netWorthHistory = [];
            const d = new Date(), pad = n => String(n).padStart(2, '0');
            const month = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
            const r2 = v => Math.round((v || 0) * 100) / 100;
            const entry = { month, value: r2(this.netWorth), assets: r2(this.netWorthAssets), debt: r2(this.netWorthLiabilities), ts: d.toISOString() };
            const i = st.netWorthHistory.findIndex(h => h.month === month);
            if (i >= 0) {
                const o = st.netWorthHistory[i];
                if (o.value === entry.value && o.assets === entry.assets && o.debt === entry.debt) return;
                st.netWorthHistory[i] = entry;
            } else {
                st.netWorthHistory.push(entry);
                st.netWorthHistory.sort((a, b) => a.month.localeCompare(b.month));
                if (st.netWorthHistory.length > 60) st.netWorthHistory = st.netWorthHistory.slice(-60);
            }
            if (this.currentSection === 'dashboard') {
                clearTimeout(this._nwRenderT);
                this._nwRenderT = setTimeout(() => this.renderNWChart(), 150);
            }
        },
        renderNWChart() {
            const canvas = this.$refs.chartNW;
            if (!canvas || typeof Chart === 'undefined') return;
            if (window._nwChart) { window._nwChart.destroy(); window._nwChart = null; }
            const light = this.isLightMode;
            const tick = light ? '#3d5a75' : '#94a3b8';
            const grid = light ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)';
            const data = this.nwChartData;
            const fmt = v => this.formatMoney(v);
            window._nwChart = new Chart(canvas.getContext('2d'), {
                type: 'line',
                data: {
                    labels: [...data.labels],
                    datasets: [
                        { label: 'Net worth', data: [...data.nw], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.12)', fill: true, tension: 0.35, pointRadius: 5, pointBackgroundColor: '#8b5cf6', borderWidth: 2.5, spanGaps: true },
                        { label: 'Cash balance', data: [...data.cash], borderColor: '#64748b', borderDash: [5, 4], backgroundColor: 'transparent', fill: false, tension: 0.35, pointRadius: 2, borderWidth: 1.5 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    plugins: {
                        legend: { labels: { color: tick, boxWidth: 12, font: { family: 'Outfit', size: 11 } } },
                        tooltip: { callbacks: { label: c => ' ' + c.dataset.label + ': ' + (c.parsed.y === null ? '—' : fmt(c.parsed.y)) } }
                    },
                    scales: {
                        x: { ticks: { color: tick, font: { family: 'Outfit', size: 10 } }, grid: { display: false } },
                        y: { ticks: { color: tick, font: { family: 'Outfit', size: 10 }, callback: v => Math.abs(v) >= 1000 ? (v / 1000).toFixed(0) + 'k' : v }, grid: { color: grid } }
                    }
                }
            });
        },

        // ====== CSV BANK STATEMENT IMPORT ======
        pickCsv() { if (this.$refs.csvFile) { this.$refs.csvFile.value = ''; this.$refs.csvFile.click(); } },
        onCsvFile(e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            if (file.size > 25 * 1024 * 1024) {
                this.showToast('CSV file is too large (max 25 MB).', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onerror = () => {
                this.showToast('Could not read the selected CSV file.', 'error');
            };
            reader.onload = ev => {
                try {
                    const rows = this.parseCSV(String(ev.target.result || ''));
                    if (rows.length < 2) { this.showToast('CSV looks empty — no data rows found.', 'error'); return; }
                    this.csv = { fileName: file.name, all: rows, hasHeader: true, dateFmt: 'dmy', mode: 'amount', invert: false, walletId: '',
                                 map: { date: '', desc: '', amount: '', debit: '', credit: '', type: '' }, over: {} };
                    const r0 = rows[0];
                    const looksData = r0.some(c => this.csvParseDate(c, 'dmy') || (/^[\s\-+()\d.,]+$/.test(String(c).trim()) && /\d/.test(c)));
                    this.csv.hasHeader = !looksData;
                    this.csvAutoMap();
                    this.modals.csvImport = true;
                } catch (err) { console.error(err); this.showToast('Could not read this CSV file.', 'error'); }
            };
            reader.readAsText(file);
        },
        closeCsvModal() {
            this.modals.csvImport = false;
            this.csv = { fileName: '', all: [], hasHeader: true, dateFmt: 'dmy', mode: 'amount', invert: false, walletId: '',
                         map: { date: '', desc: '', amount: '', debit: '', credit: '', type: '' }, over: {} };
        },
        parseCSV(text) {
            if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
            const firstLine = text.split(/\r?\n/).find(l => l.trim()) || '';
            let d = ',', best = -1;
            [',', ';', '\t', '|'].forEach(c => { const n = firstLine.split(c).length - 1; if (n > best) { best = n; d = c; } });
            const rows = []; let row = [], cur = '', q = false;
            for (let i = 0; i < text.length; i++) {
                const ch = text[i];
                if (q) {
                    if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
                    else cur += ch;
                } else if (ch === '"') q = true;
                else if (ch === d) { row.push(cur); cur = ''; }
                else if (ch === '\n' || ch === '\r') {
                    if (ch === '\r' && text[i + 1] === '\n') i++;
                    row.push(cur); cur = '';
                    if (row.some(x => x.trim() !== '')) rows.push(row);
                    row = [];
                } else cur += ch;
            }
            row.push(cur);
            if (row.some(x => x.trim() !== '')) rows.push(row);
            return rows;
        },
        csvAutoMap() {
            const c = this.csv;
            const m = { date: '', desc: '', amount: '', debit: '', credit: '', type: '' };
            const H = c.hasHeader ? c.all[0].map(h => String(h || '').toLowerCase().trim()) : [];
            const find = re => { const i = H.findIndex(h => re.test(h)); return i >= 0 ? String(i) : ''; };
            if (c.hasHeader) {
                m.date = find(/date|posted|දිනය/);
                m.desc = find(/desc|narr|detail|particular|memo|payee|merchant|remark|note|reference|text/);
                m.debit = find(/debit|withdraw|paid out|money out|\bdr\b/);
                m.credit = find(/credit|deposit|paid in|money in|\bcr\b/);
                m.amount = find(/^(amount|amt|transaction amount|txn amount|value)$/);
                m.type = find(/^(type|dr\/cr|cr\/dr|indicator|transaction type)$/);
            }
            const sample = this.csvRowsData.slice(0, 25);
            const colVals = i => sample.map(r => r[i] ?? '');
            const colCount = this.csvCols.length;
            if (m.date === '') {
                let bestI = -1, bestN = 0;
                for (let i = 0; i < colCount; i++) { const n = colVals(i).filter(v => this.csvParseDate(v, 'dmy')).length; if (n > bestN) { bestN = n; bestI = i; } }
                if (bestI >= 0 && bestN >= sample.length * 0.6) m.date = String(bestI);
            }
            if (m.amount === '' && (m.debit === '' || m.credit === '')) {
                for (let i = colCount - 1; i >= 0; i--) {
                    if (String(i) === m.date) continue;
                    const vals = colVals(i);
                    const n = vals.filter(v => /^[\s\-+()\d.,]*\d[\s\-+()\d.,]*(CR|DR)?\s*$/i.test(String(v).trim()) && this.csvNum(v) !== null).length;
                    if (n >= sample.length * 0.7) { m.amount = String(i); break; }
                }
            }
            if (m.desc === '') {
                let bestI = -1, bestLen = 0;
                for (let i = 0; i < colCount; i++) {
                    if ([m.date, m.amount, m.debit, m.credit, m.type].includes(String(i))) continue;
                    const avg = colVals(i).reduce((a, v) => a + String(v).length, 0) / Math.max(sample.length, 1);
                    if (avg > bestLen) { bestLen = avg; bestI = i; }
                }
                if (bestI >= 0) m.desc = String(bestI);
            }
            c.map = m;
            c.mode = (m.debit !== '' && m.credit !== '' && m.amount === '') ? 'split' : 'amount';
            c.over = {};
        },
        csvToggleHeader() { this.csvAutoMap(); },
        csvNum(v) {
            if (v == null) return null;
            let t = String(v).trim();
            if (!t) return null;
            let neg = false;
            if (/^\(.*\)$/.test(t)) { neg = true; t = t.slice(1, -1); }
            if (/\s*DR\.?$/i.test(t)) { neg = true; t = t.replace(/\s*DR\.?$/i, ''); }
            t = t.replace(/\s*CR\.?$/i, '');
            t = t.replace(/[^\d.,\-+]/g, '');
            if (t.startsWith('-') || t.endsWith('-')) neg = true;
            t = t.replace(/[-+]/g, '');
            if (!t || !/\d/.test(t)) return null;
            const lc = t.lastIndexOf(','), ld = t.lastIndexOf('.');
            if (lc > -1 && ld > -1) {
                if (lc > ld) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(/,/g, '');
            } else if (lc > -1) {
                if ((t.match(/,/g) || []).length === 1 && /,\d{1,2}$/.test(t)) t = t.replace(',', '.'); else t = t.replace(/,/g, '');
            }
            const n = parseFloat(t);
            if (isNaN(n)) return null;
            return neg ? -n : n;
        },
        csvParseDate(v, fmt) {
            let s = String(v || '').trim();
            if (!s) return null;
            s = s.replace(/[T\s]+\d{1,2}:\d{2}(:\d{2})?(\.\d+)?\s*(AM|PM)?(Z|[+-]\d{2}:?\d{2})?$/i, '').trim();
            const mk = (y, mo, d) => {
                if (y < 100) y += 2000;
                const dt = new Date(y, mo - 1, d, 12, 0, 0);
                return (dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d) ? dt : null;
            };
            const MN = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
            let m;
            if ((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/))) return mk(+m[1], +m[2], +m[3]);
            if ((m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/))) {
                const a = +m[1], b = +m[2];
                return fmt === 'mdy' ? mk(+m[3], a, b) : mk(+m[3], b, a);
            }
            if ((m = s.match(/^(\d{1,2})[\s\-]([A-Za-z]{3,9})[\s,\-]+(\d{2,4})$/))) { const mo = MN[m[2].slice(0, 3).toLowerCase()]; return mo ? mk(+m[3], mo, +m[1]) : null; }
            if ((m = s.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})$/))) { const mo = MN[m[1].slice(0, 3).toLowerCase()]; return mo ? mk(+m[3], mo, +m[2]) : null; }
            return null;
        },
        csvKey(dateLike, type, amount) {
            const d = new Date(dateLike), p = n => String(n).padStart(2, '0');
            return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}|${type}|${(parseFloat(amount) || 0).toFixed(2)}`;
        },
        csvGuessCat(note, type) {
            const cats = this.appData.categories;
            const pick = name => cats.includes(name) ? name : null;
            const rules = [
                [/salary|payroll|wage|bonus/i, 'Salary'],
                [/loan|emi|installment|leasing/i, 'Loan Repayment'],
                [/uber|pickme|taxi|fuel|petrol|diesel|\bbus\b|train|parking|toll|grab|ride/i, 'Transport'],
                [/restaurant|cafe|coffee|kfc|mcdonald|pizza|food|keells|cargills|grocery|supermarket|bakery|dominos|burger|eats/i, 'Food'],
                [/netflix|spotify|cinema|movie|game|steam|youtube|prime video/i, 'Entertainment'],
                [/electric|water board|\bbill\b|internet|dialog|mobitel|\bslt\b|airtel|rent|insurance|wifi|utility|recharge/i, 'Bills'],
                [/pharmacy|hospital|clinic|doctor|medical|health|channel/i, 'Health'],
                [/school|tuition|course|udemy|university|exam/i, 'Education'],
                [/amazon|daraz|shop|store|mall|fashion|clothing|aliexpress|market/i, 'Shopping'],
            ];
            for (const [re, name] of rules) {
                if (re.test(note || '')) {
                    if ((name === 'Salary') && type !== 'income') continue;
                    const p = pick(name); if (p) return p;
                }
            }
            return pick('Other') || cats[0];
        },
        csvSetOver(idx, patch) {
            this.csv.over = { ...this.csv.over, [idx]: { ...(this.csv.over[idx] || {}), ...patch } };
        },
        csvSetAll(include) {
            const o = { ...this.csv.over };
            this.csvItems.forEach(it => { if (it.valid) o[it.idx] = { ...(o[it.idx] || {}), include }; });
            this.csv.over = o;
        },
        importCsvRows() {
            const items = this.csvItems.filter(i => i.include);
            if (!items.length) { this.showToast('No rows selected to import.', 'warning'); return; }
            const base = Date.now(), wid = this.csv.walletId || null;
            items.forEach((it, k) => {
                this.appData.transactions.push({
                    id: base + k, date: it.date.toISOString(), type: it.type,
                    amount: Math.round(it.amount * 100) / 100, category: it.category,
                    note: it.note || 'Imported', tripId: null, saveId: null, walletId: wid,
                    isRecurring: false, receiptImage: null, recurringMonth: null
                });
            });
            this.saveData();
            this.closeCsvModal();
            this.showToast(`✅ ${items.length} transactions imported!`, 'success');
            this.checkBudgetWarning();
        },

        async clearData() {
            if (await uiConfirm(this.t('confirm_reset'), {danger:true,lang:this.appData.settings.lang})) {
                ['aloneMgtProV5','aloneMgtProV4','aloneMgtProV3', window.SecurityCore.DATA_KEY, window.SecurityCore.SEC_KEY].forEach(k => localStorage.removeItem(k));
                try { indexedDB.deleteDatabase('AloneMgtReceipts'); } catch(e) {}
                location.reload();
            }
        },

        // ====== SUBSCRIPTION CRUD ======
        openSubModal(sub) {
            if (sub) {
                this.editingSubId = sub.id;
                this.subForm = { name: sub.name, amount: sub.amount, billingCycle: sub.billingCycle || 'monthly', dueDay: sub.dueDay || 1, dueMonth: sub.dueMonth || 1, category: sub.category || 'Entertainment', walletId: sub.walletId || '', note: sub.note || '', color: sub.color || '#8b5cf6', icon: sub.icon || 'fa-tv' };
            } else {
                this.editingSubId = null;
                this.subForm = { name: '', amount: '', billingCycle: 'monthly', dueDay: new Date().getDate(), dueMonth: new Date().getMonth() + 1, category: 'Entertainment', walletId: '', note: '', color: '#8b5cf6', icon: 'fa-tv' };
            }
            this.modals.subscription = true;
        },
        submitSubscription() {
            if (!this.subForm.name.trim()) { this.showToast('Name is required.', 'error'); return; }
            if (!this.subForm.amount || parseFloat(this.subForm.amount) <= 0) { this.showToast('Enter a valid amount.', 'error'); return; }
            if (!this.appData.subscriptions) this.appData.subscriptions = [];
            if (this.editingSubId) {
                const idx = this.appData.subscriptions.findIndex(s => s.id === this.editingSubId);
                if (idx !== -1) {
                    this.appData.subscriptions[idx] = { ...this.appData.subscriptions[idx], ...this.subForm, amount: parseFloat(this.subForm.amount), color: this.safeColor(this.subForm.color) };
                    this.showToast('Subscription updated!');
                }
                this.editingSubId = null;
            } else {
                this.appData.subscriptions.push({
                    id: Date.now(),
                    name: this.subForm.name,
                    amount: parseFloat(this.subForm.amount),
                    billingCycle: this.subForm.billingCycle,
                    dueDay: parseInt(this.subForm.dueDay) || 1,
                    dueMonth: parseInt(this.subForm.dueMonth) || 1,
                    category: this.subForm.category,
                    walletId: this.subForm.walletId || null,
                    note: this.subForm.note || '',
                    color: this.safeColor(this.subForm.color),
                    icon: this.subForm.icon || 'fa-tv',
                    paused: false,
                    createdAt: new Date().toISOString(),
                });
                this.showToast('Subscription added! 🎉');
            }
            this.saveData();
            this.modals.subscription = false;
            this.checkSubAlerts();
        },
        async deleteSubscription(id) {
            if (await uiConfirm(this.pdfL('Delete this subscription?'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('subscriptions', id, 'Subscription removed.');
            }
        },
        toggleSubPause(id) {
            const sub = this.appData.subscriptions.find(s => s.id === id);
            if (sub) {
                sub.paused = !sub.paused;
                this.saveData();
                this.showToast(sub.paused ? '⏸ Subscription paused.' : '▶ Subscription resumed.', 'info');
            }
        },
        markSubPaid(id) {
            const sub = this.appData.subscriptions.find(s => s.id === id);
            if (!sub) return;
            const now = new Date();
            this.appData.transactions.push({
                id: Date.now(), date: now.toISOString(), type: 'expense',
                amount: sub.amount, category: sub.category || 'Bills',
                note: `${sub.name} (Subscription)`, walletId: sub.walletId || null,
                tripId: null, saveId: null, isRecurring: false, receiptImage: null, recurringMonth: null
            });
            sub.lastPaid = now.toISOString();
            this.saveData();
            this.showToast(`✓ ${sub.name} marked as paid!`);
            this.checkBudgetWarning();
        },
        openSubPayModal(id) {
            const now = new Date();
            const pad = n => String(n).padStart(2,'0');
            this.subPayForm = {
                subId: id,
                date: `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`,
                time: `${pad(now.getHours())}:${pad(now.getMinutes())}`
            };
            this.modals.subPay = true;
        },
        confirmSubPaid() {
            const { subId, date, time } = this.subPayForm;
            if (!subId || !date || !time) { this.showToast('Please select date & time.', 'error'); return; }
            const sub = this.appData.subscriptions.find(s => s.id === subId);
            if (!sub) return;
            const paidAt = new Date(`${date}T${time}:00`);
            this.appData.transactions.push({
                id: Date.now(), date: paidAt.toISOString(), type: 'expense',
                amount: sub.amount, category: sub.category || 'Bills',
                note: `${sub.name} (Subscription)`, walletId: sub.walletId || null,
                tripId: null, saveId: null, isRecurring: false, receiptImage: null, recurringMonth: null
            });
            sub.lastPaid = paidAt.toISOString();
            this.saveData();
            this.closeModal('subPay');
            this.showToast(`✓ ${sub.name} paid on ${this.formatDate(paidAt.toISOString())} at ${time}!`);
            this.checkBudgetWarning();
        },
        todayStr() {
            const n = new Date(); const p = v => String(v).padStart(2,'0');
            return `${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())}`;
        },
        yesterdayStr() {
            const n = new Date(); n.setDate(n.getDate()-1); const p = v => String(v).padStart(2,'0');
            return `${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())}`;
        },
        nowTimeStr() {
            const n = new Date(); const p = v => String(v).padStart(2,'0');
            return `${p(n.getHours())}:${p(n.getMinutes())}`;
        },
        checkSubAlerts() {
            if (!this.appData.subscriptions) return;
            this.appData.subscriptions.filter(s => !s.paused).forEach(s => {
                const daysUntil = this.upcomingSubscriptions.find(u => u.id === s.id)?.daysUntil;
                if (daysUntil !== undefined && daysUntil <= 2) {
                    setTimeout(() => this.showToast(`⚠️ ${s.name} due in ${daysUntil === 0 ? 'today' : daysUntil + ' day(s)'}!`, 'warning'), 500);
                }
            });
        },
        subDueDateLabel(sub) {
            if (sub.billingCycle === 'yearly') return `Every year on ${sub.dueDay}/${sub.dueMonth}`;
            if (sub.billingCycle === 'weekly') return `Every week`;
            const suffixes = ['th','st','nd','rd'];
            const d = parseInt(sub.dueDay);
            const v = d % 100;
            const suffix = suffixes[(v-20)%10] || suffixes[v] || suffixes[0];
            return `Every month on the ${d}${suffix}`;
        },

        // ====== WALLET CRUD ======
        editWallet(wallet) {
            this.editingWalletId = wallet.id;
            this.walletForm = { name: wallet.name, type: wallet.type, color: wallet.color, icon: wallet.icon };
            this.modals.addWallet = true;
        },
        submitWallet() {
            if (!this.walletForm.name.trim()) { this.showToast('Wallet name required.', 'error'); return; }
            const safeColor = this.safeColor(this.walletForm.color);
            if (this.editingWalletId) {
                const idx = this.appData.wallets.findIndex(w => w.id === this.editingWalletId);
                if (idx !== -1) {
                    this.appData.wallets[idx] = { ...this.appData.wallets[idx], ...this.walletForm, color: safeColor };
                    this.showToast(this.t('wallet_updated'));
                }
            } else {
                this.appData.wallets.push({
                    id: Date.now(),
                    name: this.walletForm.name,
                    type: this.walletForm.type,
                    icon: this.walletForm.icon,
                    color: safeColor,
                });
                this.showToast(this.t('wallet_added'));
            }
            this.saveData();
            this.closeModal('addWallet');
        },
        async deleteWallet(id) {
            if (this.appData.wallets.length <= 1) { this.showToast('Cannot delete last wallet!', 'error'); return; }
            if (await uiConfirm(this.pdfL('Delete this wallet? Transactions will remain.'), {danger:true,lang:this.appData.settings.lang})) {
                this.removeItemWithUndo('wallets', id, 'Wallet deleted.');
            }
        },

        // ====== TRIP EDIT ======
        editTrip(trip) {
            this.editTripForm = { id: trip.id, name: trip.name, budget: trip.budget, currency: trip.currency || '' };
            this.modals.editTrip = true;
        },
        submitEditTrip() {
            if (!this.editTripForm.name.trim()) return;
            const idx = this.appData.trips.findIndex(t => t.id === this.editTripForm.id);
            if (idx !== -1) {
                this.appData.trips[idx].name = this.editTripForm.name;
                this.appData.trips[idx].budget = parseFloat(this.editTripForm.budget) || 0;
                this.appData.trips[idx].currency = this.editTripForm.currency || '';
                this.saveData();
                this.showToast('Trip updated!');
                this.closeModal('editTrip');
            }
        },

        // ====== SAVING EDIT ======
        editSaving(sav) {
            this.editSavingForm = { id: sav.id, name: sav.name, target: sav.target };
            this.modals.editSaving = true;
        },
        submitEditSaving() {
            if (!this.editSavingForm.name.trim()) return;
            const idx = this.appData.savings.findIndex(s => s.id === this.editSavingForm.id);
            if (idx !== -1) {
                this.appData.savings[idx].name = this.editSavingForm.name;
                this.appData.savings[idx].target = parseFloat(this.editSavingForm.target) || 0;
                this.saveData();
                this.showToast('Savings goal updated!');
                this.closeModal('editSaving');
            }
        },

        // ====== LOAN EDIT ======
        editLoan(loan) {
            this.editingLoanId = loan.id;
            this.loanForm = { name: loan.name, type: loan.type, amount: loan.amount, rate: loan.rate, months: loan.months };
            this.modals.loan = true;
        },

        // ====== INVESTMENTS ======
        openInvModal() {
            this.editingInvId = null;
            const today = new Date();
            const pad = v => String(v).padStart(2,'0');
            const todayStr = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
            this.invForm = { name: '', type: 'Stocks', investedAmount: '', currentValue: '', date: todayStr, notes: '', ticker: '', quantity: '', buyPricePerUnit: '', goldWeightUnit: 'g', goldCarat: '22K', fdInterestRate: '', fdCompoundFreq: 'monthly', fdMaturityDate: '', goldBuyPriceIsLocal: false };
            this.invModalOpen = true;
        },
        editInvestment(id) {
            const inv = (this.appData.investments || []).find(i => i.id === id);
            if (!inv) return;
            this.editingInvId = id;
            this.invForm = { name: inv.name, type: inv.type, investedAmount: inv.investedAmount, currentValue: inv.currentValue, date: inv.date, notes: inv.notes || '', ticker: inv.ticker || '', quantity: inv.quantity || '', buyPricePerUnit: inv.buyPricePerUnit || '', goldWeightUnit: inv.goldWeightUnit || 'g', goldCarat: inv.goldCarat || '22K', fdInterestRate: inv.fdInterestRate || '', fdCompoundFreq: inv.fdCompoundFreq || 'monthly', fdMaturityDate: inv.fdMaturityDate || '', goldBuyPriceIsLocal: false };
            this.invModalOpen = true;
        },
        closeInvModal() { this.invModalOpen = false; this.editingInvId = null; },
        submitInvestment() {
            if (!this.invForm.name.trim()) { this.showToast('Name is required.', 'error'); return; }
            if (!this.appData.investments) this.appData.investments = [];
            const invested = parseFloat(this.invForm.investedAmount);
            // For FD: currentValue is auto-calculated later — do not validate it here
            const isFD = this.invForm.type === 'Fixed Deposit';
            const current = isFD ? 0 : parseFloat(this.invForm.currentValue);
            if (isNaN(invested) || invested <= 0) { this.showToast('Enter a valid principal / invested amount.', 'error'); return; }
            if (!isFD && (isNaN(current) || current < 0)) { this.showToast('Enter a valid current value.', 'error'); return; }

            const extraFields = {
                ticker: this.sanitizeTicker((this.invForm.ticker || '').toUpperCase()) || '',
                quantity: parseFloat(this.invForm.quantity) || 0,
                buyPricePerUnit: (() => {
                    const raw = parseFloat(this.invForm.buyPricePerUnit) || 0;
                    // If entered in home currency, convert to USD for consistent storage
                    if (this.invForm.goldBuyPriceIsLocal && this.invForm.type === 'Gold' && this.goldHasFx()) {
                        return this.goldToUSD(raw);
                    }
                    return raw;
                })(),
                goldWeightUnit: this.invForm.goldWeightUnit || 'g',
                goldCarat: this.invForm.goldCarat || '22K',
                fdInterestRate: parseFloat(this.invForm.fdInterestRate) || 0,
                fdCompoundFreq: this.invForm.fdCompoundFreq || 'monthly',
                fdMaturityDate: this.invForm.fdMaturityDate || ''
            };

            // Auto-calculate currentValue for Fixed Deposit using compound interest
            let currentVal = isFD ? invested : current; // FD default = invested amount
            if (isFD && extraFields.fdInterestRate > 0 && this.invForm.date) {
                const P = invested;
                const r = extraFields.fdInterestRate / 100;
                const freqMap = { monthly: 12, quarterly: 4, 'semi-annual': 2, annual: 1 };
                const n = freqMap[extraFields.fdCompoundFreq] || 12;
                const startDate = new Date(this.invForm.date);
                const today = new Date();
                const t = Math.max(0, (today - startDate) / (365.25 * 24 * 60 * 60 * 1000));
                currentVal = Math.round(P * Math.pow(1 + r / n, n * t) * 100) / 100;
            }

            if (this.editingInvId) {
                const idx = this.appData.investments.findIndex(i => i.id === this.editingInvId);
                if (idx !== -1) {
                    const old = this.appData.investments[idx];
                    this.appData.investments[idx] = { ...old, name: this.invForm.name, type: this.invForm.type, investedAmount: invested, currentValue: currentVal, date: this.invForm.date, notes: this.invForm.notes, ...extraFields };
                    this.showToast(this.t('inv_updated'), 'success');
                }
            } else {
                const now = new Date();
                const month = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
                this.appData.investments.push({
                    id: Date.now(),
                    name: this.invForm.name,
                    type: this.invForm.type,
                    investedAmount: invested,
                    currentValue: currentVal,
                    date: this.invForm.date,
                    notes: this.invForm.notes,
                    ...extraFields,
                    history: [{ month, value: currentVal }]
                });
                this.showToast(this.t('inv_added'), 'success');
            }
            this.saveData();
            this.closeInvModal();
            this.$nextTick(() => { this.renderInvChart(); this.renderInvMiniCharts(); });
        },
        async deleteInvestment(id) {
            if (!await uiConfirm(this.t('inv_confirm_del'), {danger:true,lang:this.appData.settings.lang})) return;
            this.removeItemWithUndo('investments', id, this.t('inv_deleted'), 'info');
            this.$nextTick(() => this.renderInvChart());
        },
        openInvUpdateModal(invId) {
            const now = new Date();
            const month = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
            const inv = (this.appData.investments || []).find(i => i.id === invId);
            this.invUpdateForm = { invId, value: inv ? inv.currentValue : '', month };
            this.invUpdateModalOpen = true;
        },
        submitInvUpdate() {
            const inv = (this.appData.investments || []).find(i => i.id === this.invUpdateForm.invId);
            if (!inv) return;
            if (!inv.history) inv.history = [];
            const month = this.invUpdateForm.month;
            const value = parseFloat(this.invUpdateForm.value);
            if (isNaN(value)) { this.showToast('Enter a valid value.', 'error'); return; }
            const existing = inv.history.findIndex(h => h.month === month);
            if (existing !== -1) inv.history[existing].value = value;
            else inv.history.push({ month, value });
            inv.history.sort((a, b) => a.month.localeCompare(b.month));
            inv.currentValue = value;
            this.saveData();
            this.invUpdateModalOpen = false;
            this.showToast('Value snapshot saved! 📊', 'success');
            this.$nextTick(() => { this.renderInvChart(); this.renderInvMiniCharts(); });
        },
        invTypeEmoji(type) {
            const map = { 'Fixed Deposit': '🏦', 'Stocks': '📈', 'Crypto': '₿', 'Gold': '🪙' };
            return map[type] || '💹';
        },
        invTypeColor(type) {
            const map = { 'Fixed Deposit': '#10b981', 'Stocks': '#3b82f6', 'Crypto': '#f59e0b', 'Gold': '#d97706' };
            return map[type] || '#6366f1';
        },
        invGainPct(inv) {
            if (!inv.investedAmount || inv.investedAmount === 0) return '0.00';
            return (((inv.currentValue - inv.investedAmount) / inv.investedAmount) * 100).toFixed(2);
        },

        // ── Fixed Deposit Helper Methods ────────────────────────────
        fdFreqPerYear(inv) {
            const freqMap = { monthly: 12, quarterly: 4, 'semi-annual': 2, annual: 1 };
            return freqMap[inv.fdCompoundFreq] || 12;
        },
        fdMaturityValue(inv) {
            if (!inv.fdInterestRate || !inv.investedAmount || !inv.date || !inv.fdMaturityDate) return null;
            const P = parseFloat(inv.investedAmount);
            const r = parseFloat(inv.fdInterestRate) / 100;
            const n = this.fdFreqPerYear(inv);
            const t = Math.max(0, (new Date(inv.fdMaturityDate) - new Date(inv.date)) / (365.25 * 24 * 60 * 60 * 1000));
            return Math.round(P * Math.pow(1 + r / n, n * t) * 100) / 100;
        },
        fdCurrentAccrued(inv) {
            if (!inv.fdInterestRate || !inv.investedAmount || !inv.date) return null;
            const P = parseFloat(inv.investedAmount);
            const r = parseFloat(inv.fdInterestRate) / 100;
            const n = this.fdFreqPerYear(inv);
            const today = new Date();
            const startDate = new Date(inv.date);
            const t = Math.max(0, (today - startDate) / (365.25 * 24 * 60 * 60 * 1000));
            return Math.round(P * Math.pow(1 + r / n, n * t) * 100) / 100;
        },
        fdMonthlyInterest(inv) {
            if (!inv.fdInterestRate || !inv.investedAmount) return null;
            const P = parseFloat(inv.investedAmount);
            const r = parseFloat(inv.fdInterestRate) / 100;
            const n = this.fdFreqPerYear(inv);
            // Monthly accrual based on compound period
            return Math.round(P * r / n * (12 / n) * 100) / 100;
        },
        fdSimpleMonthlyInterest(inv) {
            if (!inv.fdInterestRate || !inv.investedAmount) return null;
            const P = parseFloat(inv.investedAmount);
            const r = parseFloat(inv.fdInterestRate) / 100;
            return Math.round(P * r / 12 * 100) / 100;
        },
        fdDaysRemaining(inv) {
            if (!inv.fdMaturityDate) return null;
            const diff = new Date(inv.fdMaturityDate) - new Date();
            return Math.ceil(diff / (1000 * 60 * 60 * 24));
        },
        fdTotalDays(inv) {
            if (!inv.date || !inv.fdMaturityDate) return null;
            return Math.ceil((new Date(inv.fdMaturityDate) - new Date(inv.date)) / (1000 * 60 * 60 * 24));
        },
        fdProgress(inv) {
            const total = this.fdTotalDays(inv);
            if (!total || total <= 0) return 100;
            const remaining = this.fdDaysRemaining(inv);
            if (remaining === null) return 0;
            return Math.min(100, Math.max(0, Math.round(((total - remaining) / total) * 100)));
        },
        fdIsActive(inv) {
            if (!inv.fdMaturityDate) return true;
            return new Date(inv.fdMaturityDate) > new Date();
        },
        fdInterestEarned(inv) {
            const accrued = this.fdCurrentAccrued(inv);
            if (accrued === null) return null;
            return Math.round((accrued - parseFloat(inv.investedAmount)) * 100) / 100;
        },

        // ── Live ROI Methods ────────────────────────────────────────
        liveROI(inv) {
            const d = this.liveMarketData[inv.id];
            if (!d || !d.price || !inv.buyPricePerUnit || inv.buyPricePerUnit === 0) return null;
            return ((d.price - inv.buyPricePerUnit) / inv.buyPricePerUnit) * 100;
        },
        liveROIAbs(inv) {
            const d = this.liveMarketData[inv.id];
            if (!d || !d.price || !inv.quantity) return null;
            return (d.price - (inv.buyPricePerUnit || 0)) * inv.quantity;
        },
        // Only letters, digits and the symbols real ticker/coin-id strings use
        // (AAPL, BRK.B, bitcoin, ^GSPC) — this is what goes straight into a
        // request URL, so anything else (slashes, quotes, spaces, '://') is rejected
        // outright rather than being encoded-and-hoped-for-the-best.
        sanitizeTicker(raw) {
            const t = String(raw || '').trim();
            if (!t || t.length > 20 || !/^[A-Za-z0-9.\-=^]+$/.test(t)) return null;
            return t;
        },
        // A fetched "price" must be a small, finite, positive number — not
        // NaN/Infinity, not a string, not something absurd from a malformed
        // or tampered-with response — otherwise it's ignored and surfaced as
        // an error rather than silently poisoning net-worth/ROI calculations.
        isValidPrice(p) {
            return typeof p === 'number' && Number.isFinite(p) && p > 0 && p < 1e9;
        },
        async fetchLivePrice(inv) {
            if (!inv.ticker && inv.type !== 'Gold') {
                this.showToast('Add a ticker symbol first (e.g. AAPL, bitcoin)', 'warning'); return;
            }
            const safeTicker = inv.ticker ? this.sanitizeTicker(inv.ticker) : null;
            if (inv.ticker && !safeTicker) {
                this.showToast('Ticker symbol contains characters that are not allowed.', 'error');
                return;
            }
            this.$set ? this.$set(this.liveFetching, inv.id, true) : (this.liveFetching[inv.id] = true);
            try {
                let price = null;
                if (inv.type === 'Crypto') {
                    // CoinGecko — free, no key
                    const id = safeTicker.toLowerCase();
                    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(id)}&vs_currencies=usd`;
                    const r = await fetch(url);
                    const j = await r.json();
                    const raw = j?.[id]?.usd;
                    price = this.isValidPrice(raw) ? raw : null;
                } else if (inv.type === 'Stocks') {
                    // Yahoo Finance informal endpoint. No CORS-proxy fallback any
                    // more (api.allorigins.win forwarded our request through an
                    // unaudited third party) — if this direct call fails, we
                    // just report the failure instead of routing around CORS.
                    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(safeTicker)}`;
                    const r = await fetch(url);
                    const j = await r.json();
                    const raw = j?.chart?.result?.[0]?.meta?.regularMarketPrice;
                    price = this.isValidPrice(raw) ? raw : null;
                } else if (inv.type === 'Gold') {
                    await this.fetchGoldPrice();
                    price = this.isValidPrice(this.goldTracker.pricePerGram) ? this.goldTracker.pricePerGram : null;
                }
                if (price !== null) {
                    this.liveMarketData = { ...this.liveMarketData, [inv.id]: { price, updatedAt: new Date().toLocaleTimeString() } };
                    this.showToast(`Live price fetched: $${price.toLocaleString(undefined, {maximumFractionDigits:4})}`, 'success');
                } else {
                    this.showToast('Price not found or looked invalid. Check ticker symbol.', 'error');
                }
            } catch(e) {
                this.showToast('Failed to fetch price. Check connection.', 'error');
            } finally {
                this.liveFetching = { ...this.liveFetching, [inv.id]: false };
            }
        },

        // ── Gold Tracker ─────────────────────────────────────────────
        goldWeightInGrams() {
            const { weight, unit } = this.goldTracker;
            const w = parseFloat(weight) || 0;
            if (unit === 'g')         return w;
            if (unit === 'oz')        return w * 31.1035;
            if (unit === 'tola')      return w * 11.6638;
            if (unit === 'sovereign') return w * 8; // 1 Sovereign / Pawan = 8 g
            return w;
        },
        goldCaratMultiplier(carat) {
            const c = carat || this.goldTracker.carat;
            if (c === '24K') return 1;
            if (c === '22K') return 22 / 24;
            if (c === '18K') return 18 / 24;
            if (c === '14K') return 14 / 24;
            return 1;
        },
        goldPriceForCarat(carat) {
            return this.goldTracker.pricePerGram * this.goldCaratMultiplier(carat);
        },
        goldTotalValue() {
            return this.goldWeightInGrams() * this.goldPriceForCarat(this.goldTracker.carat);
        },
        goldProfitLoss() {
            const buyPriceInput = parseFloat(this.goldTracker.buyPrice) || 0;
            if (!buyPriceInput || !this.goldTracker.pricePerGram) return null;
            const currentValUSD = this.goldTotalValue();
            // If buy price was entered in local currency, convert to USD for comparison
            const buyPriceUSD = this.goldBuyPriceInLocalMode()
                ? this.goldToUSD(buyPriceInput)
                : buyPriceInput;
            const pl = currentValUSD - buyPriceUSD;
            return { amount: pl, amountUSD: pl, pct: (pl / buyPriceUSD) * 100 };
        },
        // ── Local-currency helpers ────────────────────────────────────
        goldHasFx() {
            const cur = this.appData.settings.currency;
            return !!(cur && cur !== 'USD' && this.fxRates['USD'] && this.fxRates[cur]);
        },
        goldToLocal(usdAmt) {
            if (!this.goldHasFx()) return usdAmt;
            const cur = this.appData.settings.currency;
            return (parseFloat(usdAmt) / (this.fxRates['USD'] || 1)) * (this.fxRates[cur] || 1);
        },
        goldToUSD(localAmt) {
            if (!this.goldHasFx()) return localAmt;
            const cur = this.appData.settings.currency;
            return (parseFloat(localAmt) / (this.fxRates[cur] || 1)) * (this.fxRates['USD'] || 1);
        },
        // True when local-currency toggle is on AND FX rates are available
        goldBuyPriceInLocalMode() {
            return this.goldTracker.showLocal && this.goldHasFx();
        },
        // Returns the currency symbol to show beside the buy-price input
        goldBuyPriceCurrencySymbol() {
            if (this.goldBuyPriceInLocalMode()) {
                // Try to get the symbol from Intl
                try {
                    const formatted = new Intl.NumberFormat('en-US', {
                        style: 'currency', currency: this.appData.settings.currency,
                        minimumFractionDigits: 0, maximumFractionDigits: 0
                    }).format(0);
                    const sym = formatted.replace(/[\d,.\s]/g, '').trim();
                    return sym || this.appData.settings.currency;
                } catch(e) { return this.appData.settings.currency; }
            }
            return '$';
        },
        // Format the buy price in whatever mode is active
        goldFmtBuyPrice(val) {
            if (!val || isNaN(val)) return '—';
            if (this.goldBuyPriceInLocalMode()) {
                return this.cvFmtCurrency(val, this.appData.settings.currency);
            }
            return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        },
        goldFmt(usdAmt) {
            // If local mode ON and FX available → format in home currency; else USD
            if (this.goldTracker.showLocal && this.goldHasFx()) {
                const local = this.goldToLocal(usdAmt);
                return this.cvFmtCurrency(local, this.appData.settings.currency);
            }
            return '$' + (parseFloat(usdAmt) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        },
        goldLocalCurrencyLabel() {
            return this.goldTracker.showLocal && this.goldHasFx()
                ? this.appData.settings.currency
                : 'USD';
        },
        // ── Country-specific primary metric ──────────────────────────
        goldLocalMetric() {
            const cur = this.appData.settings.currency;
            // Returns { label, usdValue } – the "hero" unit for this country
            const pGram = this.goldPriceForCarat(this.goldTracker.carat);
            const pOz   = this.goldTracker.priceUSD * this.goldCaratMultiplier(this.goldTracker.carat);
            const p10g  = pGram * 10;
            const pSov  = pGram * 8;
            const pTola = pGram * 11.6638;
            if (['LKR','PKR','BDT'].includes(cur))
                return { label: 'Per Sovereign (පවුම / 8g)', usdValue: pSov };
            if (['INR'].includes(cur))
                return { label: 'Per 10 Grams', usdValue: p10g };
            if (['AED','SAR','QAR','KWD','OMR','BHD'].includes(cur))
                return { label: 'Per Gram (Gulf)', usdValue: pGram };
            if (['USD','EUR','GBP','AUD','CAD','CHF','NZD'].includes(cur))
                return { label: 'Per Troy Oz', usdValue: pOz };
            if (['JPY','KRW','IDR'].includes(cur))
                return { label: 'Per Gram', usdValue: pGram };
            // default
            return { label: 'Per Gram', usdValue: pGram };
        },
        // ─────────────────────────────────────────────────────────────
        async fetchGoldPrice() {
            this.goldTracker.fetching = true;
            try {
                let priceOz = null;

                // ── Priority 1: XAU already in loaded FX rates ──
                // fawazahmed0 currency-api includes XAU (gold troy oz).
                // fxRates['XAU'] = how many troy oz = 1 USD → invert for USD/oz
                if (this.fxRates['XAU'] && this.fxRates['XAU'] > 0) {
                    priceOz = 1 / this.fxRates['XAU'];
                }

                // ── Priority 2: Load FX rates (which include XAU) ──
                if (!priceOz) {
                    await this.fetchLiveRates(false);
                    if (this.fxRates['XAU'] && this.fxRates['XAU'] > 0) {
                        priceOz = 1 / this.fxRates['XAU'];
                    }
                }

                // ── Priority 3: metals.live primary ──
                if (!priceOz) {
                    try {
                        const r = await fetch('https://api.metals.live/v1/spot/gold');
                        if (r.ok) {
                            const j = await r.json();
                            const p = Array.isArray(j) ? j[0]?.price : j?.price;
                            if (typeof p === 'number' && Number.isFinite(p) && p > 100 && p < 100000) priceOz = p;
                        }
                    } catch(e) { /* ignore CORS / network errors */ }
                }

                // ── Priority 4: metals.live fallback ──
                if (!priceOz) {
                    try {
                        const r2 = await fetch('https://api.metals.live/v1/spot');
                        if (r2.ok) {
                            const j2 = await r2.json();
                            const p = j2?.gold ?? null;
                            if (typeof p === 'number' && Number.isFinite(p) && p > 100 && p < 100000) priceOz = p;
                        }
                    } catch(e) { /* ignore */ }
                }

                if (priceOz && priceOz > 100 && priceOz < 100000) { // sanity check: gold always $100–$100,000/oz
                    const perGram = priceOz / 31.1035;
                    this.goldTracker.pricePerGram = Math.round(perGram * 100) / 100;
                    this.goldTracker.priceUSD = Math.round(priceOz * 100) / 100;
                    this.goldTracker.lastUpdated = new Date().toLocaleTimeString();
                    // Auto-enable local currency if FX rates are already loaded
                    if (this.goldHasFx() && !this.goldTracker.showLocal) {
                        this.goldTracker.showLocal = true;
                    }
                    this.showToast('🪙 Gold: $' + this.goldTracker.priceUSD.toFixed(2) + '/oz', 'success');
                    await this.fetchGoldHistory();
                } else {
                    this.showToast('Could not fetch gold price. Check connection.', 'error');
                }
            } catch(e) {
                this.showToast('Gold price fetch failed.', 'error');
            } finally {
                this.goldTracker.fetching = false;
            }
        },
        async fetchGoldHistory() {
            try {
                const range = this.goldTracker.historyRange || '7d';
                const days = range === '7d' ? 7 : 30;
                const basePrice = this.goldTracker.priceUSD;
                if (!basePrice) return;

                // ── Try real historical data from metals.live ──────────────
                let history = [];
                let usedReal = false;
                try {
                    // metals.live provides historical OHLCV for gold
                    const r = await fetch(`https://api.metals.live/v1/spot/gold/history?days=${days}`);
                    if (r.ok) {
                        const j = await r.json();
                        // Response may be array of { date, price } or { timestamp, price }
                        if (Array.isArray(j) && j.length > 1) {
                            history = j.slice(-days).map(item => {
                                const d = item.date
                                    ? new Date(item.date)
                                    : new Date(item.timestamp * 1000);
                                return {
                                    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                                    price: Math.round((item.price || item.close || item.value) * 100) / 100
                                };
                            }).filter(x => x.price > 0);
                            if (history.length > 2) usedReal = true;
                        }
                    }
                } catch(e) { /* fall through to simulation */ }

                // ── Fallback: realistic simulation using live price as anchor ──
                if (!usedReal) {
                    const now = new Date();
                    // Use a seeded pseudo-random walk so it looks consistent
                    let price = basePrice;
                    const dayPrices = [price];
                    for (let i = 1; i < days; i++) {
                        // Correlated random walk: ±0.5% drift, ±0.8% noise
                        const drift = (Math.sin(i * 0.7 + 2.1) * 0.005 + Math.cos(i * 1.3) * 0.003) * price;
                        price = Math.max(price * 0.97, price + drift);
                        dayPrices.unshift(price);
                    }
                    history = dayPrices.map((p, idx) => {
                        const d = new Date(now);
                        d.setDate(d.getDate() - (dayPrices.length - 1 - idx));
                        return {
                            date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                            price: Math.round(p * 100) / 100
                        };
                    });
                    // Anchor last point to actual live price
                    if (history.length) history[history.length - 1].price = Math.round(basePrice * 100) / 100;
                }

                this.goldTracker.historyData = history;
                this.goldTracker.historyIsReal = usedReal;
                this.$nextTick(() => this.renderGoldChart());
            } catch(e) { console.warn('Gold history error', e); }
        },
        renderGoldChart() {
            const canvas = document.getElementById('goldHistoryChart');
            if (!canvas || !this.goldTracker.historyData.length) return;
            // Store chart instance OUTSIDE Vue reactivity to avoid proxy conflicts
            if (window._goldChartInst) { window._goldChartInst.destroy(); window._goldChartInst = null; }
            const labels = this.goldTracker.historyData.map(d => d.date);
            const prices = this.goldTracker.historyData.map(d =>
                this.goldTracker.showLocal && this.goldHasFx() ? Math.round(this.goldToLocal(d.price) * 100) / 100 : d.price
            );
            const isUp = prices[prices.length - 1] >= prices[0];
            const color = isUp ? '#f59e0b' : '#ef4444';
            const cur = this.goldTracker.showLocal && this.goldHasFx() ? this.appData.settings.currency : 'USD';
            window._goldChartInst = new Chart(canvas, {
                type: 'line',
                data: {
                    labels,
                    datasets: [{
                        data: prices,
                        borderColor: color,
                        backgroundColor: isUp ? 'rgba(245,158,11,0.08)' : 'rgba(239,68,68,0.08)',
                        borderWidth: 2, pointRadius: 3, pointBackgroundColor: color,
                        fill: true, tension: 0.4
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: { callbacks: { label: ctx => cur + ' ' + ctx.parsed.y.toLocaleString('en-US', { maximumFractionDigits: 2 }) + '/oz' } }
                    },
                    scales: {
                        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 10 }, maxTicksLimit: 7 } },
                        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 10 }, callback: v => cur + ' ' + v.toLocaleString('en-US', { maximumFractionDigits: 0 }) } }
                    }
                }
            });
        },
        goldUnitLabel() {
            return { g: 'gram', oz: 'troy oz', tola: 'tola', sovereign: 'sovereign (pawan)' }[this.goldTracker.unit] || 'gram';
        },
        invTotalByType(type) {
            return (this.appData.investments || []).filter(i => i.type === type).reduce((a, i) => a + parseFloat(i.currentValue || 0), 0);
        },
        invGainByType(type) {
            const invs = (this.appData.investments || []).filter(i => i.type === type);
            if (!invs.length) return 0;
            const invested = invs.reduce((a, i) => a + parseFloat(i.investedAmount || 0), 0);
            const current = invs.reduce((a, i) => a + parseFloat(i.currentValue || 0), 0);
            if (invested === 0) return 0;
            return ((current - invested) / invested) * 100;
        },
        renderInvChart() {
            const investments = this.appData.investments || [];
            if (!investments.length) return;
            const canvas = document.getElementById('invChart');
            if (!canvas) return;
            if (this.invChartInstance) { this.invChartInstance.destroy(); this.invChartInstance = null; }

            const isDark = !this.isLightMode;
            const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
            const textColor = isDark ? '#94a3b8' : '#64748b';
            const fmtMoney = v => this.formatMoney(v);

            let datasets = [];
            let labels = [];

            if (this.invChartView === 'all') {
                const monthMap = {};
                for (const inv of investments) {
                    if (!inv.history) continue;
                    for (const h of inv.history) {
                        if (!monthMap[h.month]) monthMap[h.month] = 0;
                        monthMap[h.month] += parseFloat(h.value) || 0;
                    }
                }
                labels = Object.keys(monthMap).sort();
                if (!labels.length) return;
                const values = labels.map(m => monthMap[m]);
                const totalInvested = investments.reduce((a, i) => a + parseFloat(i.investedAmount || 0), 0);
                datasets = [
                    {
                        label: 'Portfolio Value',
                        data: values,
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16,185,129,0.08)',
                        tension: 0.4, fill: true, pointRadius: 5,
                        pointBackgroundColor: '#10b981', pointBorderColor: '#0f172a', pointBorderWidth: 2
                    },
                    {
                        label: 'Total Invested',
                        data: labels.map(() => totalInvested),
                        borderColor: '#475569', borderDash: [6, 3],
                        backgroundColor: 'transparent', tension: 0,
                        fill: false, pointRadius: 0, borderWidth: 1.5
                    }
                ];
            } else {
                const inv = investments.find(i => i.id === this.invChartView);
                if (!inv || !inv.history || !inv.history.length) return;
                const color = this.invTypeColor(inv.type);
                labels = inv.history.map(h => h.month);
                const values = inv.history.map(h => parseFloat(h.value) || 0);
                datasets = [
                    {
                        label: inv.name,
                        data: values,
                        borderColor: color,
                        backgroundColor: color + '18',
                        tension: 0.4, fill: true, pointRadius: 5,
                        pointBackgroundColor: color, pointBorderColor: '#0f172a', pointBorderWidth: 2
                    },
                    {
                        label: 'Invested',
                        data: labels.map(() => parseFloat(inv.investedAmount) || 0),
                        borderColor: '#475569', borderDash: [6, 3],
                        backgroundColor: 'transparent', tension: 0,
                        fill: false, pointRadius: 0, borderWidth: 1.5
                    }
                ];
            }

            this.invChartInstance = new Chart(canvas, {
                type: 'line',
                data: { labels, datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    plugins: {
                        legend: {
                            display: true,
                            labels: { color: textColor, boxWidth: 12, font: { size: 11, family: 'Outfit' }, padding: 16 }
                        },
                        tooltip: {
                            callbacks: {
                                label: ctx => ' ' + ctx.dataset.label + ': ' + fmtMoney(ctx.parsed.y)
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: textColor, font: { size: 10 }, maxRotation: 0 },
                            grid: { color: gridColor }
                        },
                        y: {
                            ticks: { color: textColor, font: { size: 10 }, callback: v => fmtMoney(v) },
                            grid: { color: gridColor }
                        }
                    }
                }
            });
        },
        renderInvMiniCharts() {
            const investments = this.appData.investments || [];
            for (const inv of investments) {
                if (!inv.history || inv.history.length < 2) continue;
                const canvasId = 'inv-mini-' + inv.id;
                const canvas = document.getElementById(canvasId);
                if (!canvas) continue;
                if (canvas._invChart) { canvas._invChart.destroy(); canvas._invChart = null; }
                const color = this.invTypeColor(inv.type);
                const labels = inv.history.map(h => h.month);
                const values = inv.history.map(h => parseFloat(h.value) || 0);
                const isGain = values[values.length - 1] >= parseFloat(inv.investedAmount || 0);
                const lineColor = isGain ? '#10b981' : '#ef4444';
                canvas._invChart = new Chart(canvas, {
                    type: 'line',
                    data: {
                        labels,
                        datasets: [{
                            data: values,
                            borderColor: lineColor,
                            backgroundColor: lineColor + '18',
                            tension: 0.4, fill: true,
                            pointRadius: 2, borderWidth: 1.5
                        }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false,
                        plugins: { legend: { display: false }, tooltip: { enabled: false } },
                        scales: { x: { display: false }, y: { display: false } }
                    }
                });
            }
        },
    },

    mounted() {
        // Apply saved theme
        this.applyTheme();

        // No PIN set → open the app straight away (PIN is optional, set it in Settings)
        if (this.securityMode === 'nopin') this.startNoPinMode();
        // PIN + biometric set → pop the fingerprint / face prompt straight away
        else if (this.securityMode === 'unlock' && this.bioActive && this.lockRemaining <= 0) setTimeout(() => this.verifyBiometric({ auto: true }), 350);

        // Keyboard support for PIN lock/setup screen (digits, Backspace, Enter)
        window.addEventListener('keydown', (e) => {
            if (this.isAuthenticated) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            const tag = (e.target && e.target.tagName || '').toUpperCase();
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (/^[0-9]$/.test(e.key)) {
                e.preventDefault();
                if (this.pinBuffer.length < this.pinPadLen()) this.pinInput(e.key);
            } else if (e.key === 'Backspace' || e.key === 'Delete') {
                e.preventDefault();
                this.pinInput('del');
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (this.pinBuffer.length === this.pinPadLen()) this.handlePinComplete();
            }
        });

        // Lockout countdown ticker for the PIN screen
        this._lockTicker = setInterval(() => {
            if (this.lockRemaining > 0) this.lockRemaining--;
        }, 1000);

        // IndexedDB receipt images startup load (localStorage 5MB limit bypass)
        this.loadReceiptsFromIDB();

        // Process recurring on login (if no PIN required)
        if (this.isAuthenticated) {
            this.$nextTick(() => {
                this.processRecurring();
                this.checkSubAlerts();
                this.checkAndNotify();
                this.snapshotNetWorth();
                this.renderNWChart();
                this.checkBackupDue();
            });
        }

        // ════ Firebase Auth State Listener ════════════════════
        // FIX: Firebase sign-out / session expiry should NEVER lock the app or clear local data.
        // The app always works with localStorage — cloud sync is optional/additive only.
        const _handleAuthChange = (user) => {
            const wasLoggedIn = !!this.firebaseUser;
            this.firebaseUser = user;
            this.fbAuthLoading = false;
            if (user) {
                // PIN is now always required to decrypt local data, so signing
                // into Firebase alone can never unlock the app any more — only
                // attemptLogin()/verifyBiometric()/finishPinSetup() do that.
                // If the app is already unlocked, go get the cloud data now;
                // otherwise loadFromCloud()/startRealtimeSync() are re-called
                // right after a successful unlock (see those success paths).
                if (this.isAuthenticated) {
                    this.$nextTick(() => {
                        this.loadFromCloud().then(() => this.startRealtimeSync());
                    });
                }
            } else {
                // User logged out / session expired — stop cloud sync but keep app running with local data
                // Do NOT reload, do NOT lock the app, do NOT clear appData
                this.stopRealtimeSync();
                this.cloudSyncStatus = 'offline';
                this.cloudSyncMsg = 'Not signed in — local data only';
                // Only apply PIN/bio lock if user manually triggered logout (wasLoggedIn flag)
                // On first load with no user, just keep isAuthenticated as-is (set by PIN check earlier)
            }
        };

        if (window._fbAuth) {
            window._fbAuth.onAuthStateChanged(_handleAuthChange);
        } else {
            // Firebase not yet ready — poll briefly
            let tries = 0;
            const poll = setInterval(() => {
                tries++;
                if (window._fbAuth) {
                    clearInterval(poll);
                    window._fbAuth.onAuthStateChanged(_handleAuthChange);
                } else if (tries > 30) {
                    // Firebase unavailable (offline?) — let app run without it
                    clearInterval(poll);
                    this.fbAuthLoading = false;
                }
            }, 100);
        }
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', async () => {
                try {
                    const reg = await navigator.serviceWorker.register('./sw.js');
                    console.log('[SW] Registered:', reg.scope);
                    const newWorker = reg.installing || reg.waiting;
                    if (newWorker) {
                        const banner = document.getElementById('sw-setup-banner');
                        if (banner) banner.style.display = 'flex';
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'activated') {
                                if (banner) {
                                    banner.innerHTML = '<i class="fa-solid fa-circle-check mr-2"></i> App is now 100% offline ready!';
                                    banner.style.background = '#10b981';
                                    setTimeout(() => { banner.style.opacity='0'; setTimeout(()=>banner.remove(),500); }, 3000);
                                }
                            }
                        });
                    }
                } catch(err) {
                    // sw.js not present — app still works fully, just without offline caching
                    console.log('[SW] Not registered (sw.js not found — offline caching disabled)');
                }
            });
        }

        // Online / Offline banner
        const showOffline = () => {
            const el = document.getElementById('offline-banner');
            if (el) el.classList.remove('hidden');
        };
        const showOnline = () => {
            const el = document.getElementById('offline-banner');
            if (el) el.classList.add('hidden');
        };
        window.addEventListener('offline', showOffline);
        window.addEventListener('online', () => {
            showOnline();
            // Auto-retry cloud sync when network comes back
            if (this.firebaseUser && (this.cloudSyncStatus === 'offline' || this.cloudSyncStatus === 'error')) {
                console.log('[Network] Back online — retrying cloud sync...');
                this.loadFromCloud().then(() => this.startRealtimeSync());
            }
        });
        if (!navigator.onLine) showOffline();

        // Android hardware back button / gesture handler (called from MainActivity.java)
        window.__handleAndroidBack = () => {
            const tdlBtn = document.getElementById('tdl-cancel') || document.getElementById('tdl-ok');
            if (document.getElementById('tdl-backdrop') && tdlBtn) { tdlBtn.click(); return true; }
            const tsd = document.getElementById('tsd-backdrop');
            if (tsd) { tsd.click(); return true; }
            if (this.showForgotPin) { this.showForgotPin = false; return true; }
            if (!this.isAuthenticated) return false;
            if (this.viewingReceiptUrl) { this.viewingReceiptUrl = null; return true; }
            if (this.showFbModal) { this.showFbModal = false; return true; }
            if (this.showPinSetup) { this.showPinSetup = false; return true; }
            if (this.showPinOff) { this.showPinOff = false; return true; }
            for (const k of Object.keys(this.modals || {})) {
                if (this.modals[k]) { this.modals[k] = false; return true; }
            }
            if (this.drawerOpen) { this.drawerOpen = false; return true; }
            if (this.currentSection && this.currentSection !== 'dashboard') {
                this.currentSection = 'dashboard';
                return true;
            }
            return false;
        };
    }
}).component('app-date', AppDate).component('app-time', AppTime).mount('#app');
