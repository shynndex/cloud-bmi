class BMICalculator {
    constructor() {
        this.heightInput = document.getElementById('height');
        this.weightInput = document.getElementById('weight');
        this.calculateBtn = document.getElementById('calculate');
        this.clearBtn = document.getElementById('clear');
        this.result = document.getElementById('result');
        this.notification = document.getElementById('notification');
        
        this.initializeEventListeners();
        this.loadSavedData();
    }
    
    initializeEventListeners() {
        this.calculateBtn.addEventListener('click', () => this.calculateBMI());
        this.clearBtn.addEventListener('click', () => this.clearFields());
        
        // Touch events for mobile
        this.calculateBtn.addEventListener('touchstart', this.handleTouch);
        this.clearBtn.addEventListener('touchstart', this.handleTouch);
        
        // Auto-save data
        this.heightInput.addEventListener('input', () => this.saveData());
        this.weightInput.addEventListener('input', () => this.saveData());
        
        // Enter key support
        [this.heightInput, this.weightInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.calculateBMI();
            });
        });
    }
    
    handleTouch(e) {
        e.preventDefault();
        this.click();
    }
    
    calculateBMI() {
        const height = parseFloat(this.heightInput.value);
        const weight = parseFloat(this.weightInput.value);
        
        // Validation
        if (!this.validateInputs(height, weight)) return;
        
        // Calculate BMI
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const category = this.getBMICategory(bmi);
        
        // Display result
        this.displayResult(bmi, category);
        
        // Haptic feedback (if supported)
        this.triggerHapticFeedback();
    }
    
    validateInputs(height, weight) {
        if (isNaN(height) || isNaN(weight)) {
            this.showNotification('Vui lòng nhập số hợp lệ!', 'error');
            return false;
        }
        
        if (height <= 0 || weight <= 0) {
            this.showNotification('Chiều cao và cân nặng phải lớn hơn 0!', 'error');
            return false;
        }
        
        if (height < 50 || height > 300) {
            this.showNotification('Chiều cao không hợp lý (50-300cm)!', 'error');
            return false;
        }
        
        if (weight < 10 || weight > 500) {
            this.showNotification('Cân nặng không hợp lý (10-500kg)!', 'error');
            return false;
        }
        
        return true;
    }
    
    getBMICategory(bmi) {
        if (bmi < 18.5) return { text: 'Thiếu cân', color: '#74b9ff' };
        if (bmi < 25) return { text: 'Bình thường', color: '#00b894' };
        if (bmi < 30) return { text: 'Thừa cân', color: '#fdcb6e' };
        return { text: 'Béo phì', color: '#e17055' };
    }
    
    displayResult(bmi, category) {
        const bmiValue = this.result.querySelector('.bmi-value');
        const bmiCategory = this.result.querySelector('.bmi-category');
        
        bmiValue.textContent = `BMI: ${bmi.toFixed(1)}`;
        bmiCategory.textContent = `Phân loại: ${category.text}`;
        bmiCategory.style.color = category.color;
        
        this.result.classList.remove('hidden');
        this.hideNotification();
    }
    
    showNotification(message, type = 'error') {
        this.notification.textContent = message;
        this.notification.className = `notification ${type}`;
        this.notification.classList.remove('hidden');
        
        setTimeout(() => this.hideNotification(), 3000);
    }
    
    hideNotification() {
        this.notification.classList.add('hidden');
    }
    
    clearFields() {
        this.heightInput.value = '';
        this.weightInput.value = '';
        this.result.classList.add('hidden');
        this.hideNotification();
        this.clearSavedData();
    }
    
    // Local Storage for data persistence
    saveData() {
        localStorage.setItem('bmi_height', this.heightInput.value);
        localStorage.setItem('bmi_weight', this.weightInput.value);
    }
    
    loadSavedData() {
        const savedHeight = localStorage.getItem('bmi_height');
        const savedWeight = localStorage.getItem('bmi_weight');
        
        if (savedHeight) this.heightInput.value = savedHeight;
        if (savedWeight) this.weightInput.value = savedWeight;
    }
    
    clearSavedData() {
        localStorage.removeItem('bmi_height');
        localStorage.removeItem('bmi_weight');
    }
    
    // Mobile-specific features
    triggerHapticFeedback() {
        if (navigator.vibrate) {
            navigator.vibrate(50); // Vibrate for 50ms
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BMICalculator();
});

// Service Worker for PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Service Worker registered'))
        .catch(err => console.log('Service Worker registration failed'));
}