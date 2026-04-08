// Password Generator App
class PasswordGenerator {
    constructor() {
        this.length = 16;
        this.options = {
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: false
        };
        this.theme = 'blue';
        this.darkMode = false;
        
        this.characters = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };
        
        this.init();
    }
    
    init() {
        this.cacheElements();
        this.loadSettings();
        this.bindEvents();
        this.generate();
    }
    
    cacheElements() {
        // Main screen elements
        this.passwordOutput = document.getElementById('passwordOutput');
        this.strengthIndicator = document.getElementById('strengthIndicator');
        this.generateBtn = document.getElementById('generateBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.lengthSlider = document.getElementById('lengthSlider');
        this.lengthValue = document.getElementById('lengthValue');
        this.settingsBtn = document.getElementById('settingsBtn');
        
        // Checkbox elements
        this.uppercaseCheckbox = document.getElementById('uppercase');
        this.lowercaseCheckbox = document.getElementById('lowercase');
        this.numbersCheckbox = document.getElementById('numbers');
        this.symbolsCheckbox = document.getElementById('symbols');
        
        // Screen elements
        this.mainScreen = document.getElementById('mainScreen');
        this.settingsScreen = document.getElementById('settingsScreen');
        
        // Settings elements
        this.backBtn = document.getElementById('backBtn');
        this.darkModeToggle = document.getElementById('darkModeToggle');
        this.resetBtn = document.getElementById('resetBtn');
        this.themeButtons = document.querySelectorAll('.theme-btn');
        
        // Notification
        this.notification = document.getElementById('notification');
        this.notificationText = document.getElementById('notificationText');
    }
    
    bindEvents() {
        // Generate button
        this.generateBtn.addEventListener('click', () => this.generate());
        
        // Copy button
        this.copyBtn.addEventListener('click', () => this.copy());
        
        // Length slider
        this.lengthSlider.addEventListener('input', (e) => {
            this.length = parseInt(e.target.value);
            this.lengthValue.textContent = this.length;
        });
        
        this.lengthSlider.addEventListener('change', () => this.generate());
        
        // Checkboxes
        this.uppercaseCheckbox.addEventListener('change', (e) => {
            this.options.uppercase = e.target.checked;
            this.validateOptions();
            this.generate();
        });
        
        this.lowercaseCheckbox.addEventListener('change', (e) => {
            this.options.lowercase = e.target.checked;
            this.validateOptions();
            this.generate();
        });
        
        this.numbersCheckbox.addEventListener('change', (e) => {
            this.options.numbers = e.target.checked;
            this.validateOptions();
            this.generate();
        });
        
        this.symbolsCheckbox.addEventListener('change', (e) => {
            this.options.symbols = e.target.checked;
            this.validateOptions();
            this.generate();
        });
        
        // Screen navigation
        this.settingsBtn.addEventListener('click', () => this.showSettings());
        this.backBtn.addEventListener('click', () => this.showMain());
        
        // Settings
        this.darkModeToggle.addEventListener('change', (e) => {
            this.darkMode = e.target.checked;
            this.applyTheme();
            this.saveSettings();
        });
        
        this.themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.theme = btn.dataset.theme;
                this.applyTheme();
                this.updateThemeButtons();
                this.saveSettings();
            });
        });
        
        this.resetBtn.addEventListener('click', () => this.resetSettings());
    }
    
    validateOptions() {
        const hasSelected = Object.values(this.options).some(v => v);
        if (!hasSelected) {
            this.options.lowercase = true;
            this.lowercaseCheckbox.checked = true;
        }
    }
    
    generate() {
        let chars = '';
        if (this.options.uppercase) chars += this.characters.uppercase;
        if (this.options.lowercase) chars += this.characters.lowercase;
        if (this.options.numbers) chars += this.characters.numbers;
        if (this.options.symbols) chars += this.characters.symbols;
        
        let password = '';
        const array = new Uint32Array(this.length);
        crypto.getRandomValues(array);
        
        for (let i = 0; i < this.length; i++) {
            password += chars[array[i] % chars.length];
        }
        
        this.passwordOutput.value = password;
        this.updateStrengthIndicator(password);
    }
    
    updateStrengthIndicator(password) {
        const strength = this.calculateStrength(password);
        this.strengthIndicator.className = 'strength-indicator';
        
        if (strength < 30) {
            this.strengthIndicator.classList.add('weak');
        } else if (strength < 60) {
            this.strengthIndicator.classList.add('medium');
        } else {
            this.strengthIndicator.classList.add('strong');
        }
    }
    
    calculateStrength(password) {
        let score = 0;
        
        // Length contribution (up to 40 points)
        score += Math.min(password.length * 2, 40);
        
        // Character variety (up to 60 points)
        if (/[A-Z]/.test(password)) score += 15;
        if (/[a-z]/.test(password)) score += 15;
        if (/[0-9]/.test(password)) score += 15;
        if (/[^A-Za-z0-9]/.test(password)) score += 15;
        
        return score;
    }
    
    async copy() {
        const password = this.passwordOutput.value;
        if (!password) return;
        
        try {
            await navigator.clipboard.writeText(password);
            this.showNotification('Password copied to clipboard!');
        } catch (err) {
            // Fallback
            this.passwordOutput.select();
            document.execCommand('copy');
            this.showNotification('Password copied to clipboard!');
        }
    }
    
    showNotification(message) {
        this.notificationText.textContent = message;
        this.notification.classList.add('show');
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 2000);
    }
    
    showSettings() {
        this.mainScreen.classList.remove('active');
        this.settingsScreen.classList.add('active');
    }
    
    showMain() {
        this.settingsScreen.classList.remove('active');
        this.mainScreen.classList.add('active');
    }
    
    applyTheme() {
        const themeColors = {
            blue: '#3b82f6',
            green: '#10b981',
            purple: '#8b5cf6',
            orange: '#f59e0b',
            pink: '#ec4899'
        };
        
        document.documentElement.style.setProperty('--theme', themeColors[this.theme]);
        
        // Set hover color (darker version)
        const hoverColors = {
            blue: '#2563eb',
            green: '#059669',
            purple: '#7c3aed',
            orange: '#d97706',
            pink: '#db2777'
        };
        document.documentElement.style.setProperty('--theme-hover', hoverColors[this.theme]);
        
        // Apply dark mode
        if (this.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }
    
    updateThemeButtons() {
        this.themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === this.theme);
        });
    }
    
    loadSettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('passwordGenSettings'));
            if (settings) {
                this.length = settings.length || 16;
                this.options = { ...this.options, ...settings.options };
                this.theme = settings.theme || 'blue';
                this.darkMode = settings.darkMode || false;
            }
        } catch (e) {
            console.error('Failed to load settings:', e);
        }
        
        // Apply loaded settings to UI
        this.lengthSlider.value = this.length;
        this.lengthValue.textContent = this.length;
        
        this.uppercaseCheckbox.checked = this.options.uppercase;
        this.lowercaseCheckbox.checked = this.options.lowercase;
        this.numbersCheckbox.checked = this.options.numbers;
        this.symbolsCheckbox.checked = this.options.symbols;
        
        this.darkModeToggle.checked = this.darkMode;
        this.updateThemeButtons();
        this.applyTheme();
    }
    
    saveSettings() {
        const settings = {
            length: this.length,
            options: this.options,
            theme: this.theme,
            darkMode: this.darkMode
        };
        
        try {
            localStorage.setItem('passwordGenSettings', JSON.stringify(settings));
        } catch (e) {
            console.error('Failed to save settings:', e);
        }
    }
    
    resetSettings() {
        this.length = 16;
        this.options = {
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: false
        };
        this.theme = 'blue';
        this.darkMode = false;
        
        // Update UI
        this.lengthSlider.value = this.length;
        this.lengthValue.textContent = this.length;
        
        this.uppercaseCheckbox.checked = this.options.uppercase;
        this.lowercaseCheckbox.checked = this.options.lowercase;
        this.numbersCheckbox.checked = this.options.numbers;
        this.symbolsCheckbox.checked = this.options.symbols;
        
        this.darkModeToggle.checked = false;
        this.updateThemeButtons();
        this.applyTheme();
        
        this.saveSettings();
        this.generate();
        
        this.showNotification('Settings reset!');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
});
