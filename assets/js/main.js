// Service tabs with accordion and image switching
document.querySelectorAll('.service-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const service = this.getAttribute('data-service');
        
        // Update active tab
        document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Update active image
        document.querySelectorAll('.service-image').forEach(img => img.classList.remove('active'));
        document.querySelector(`.service-image[data-service="${service}"]`).classList.add('active');
    });
});

// Specialization tabs
document.querySelectorAll('.spec-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');
        
        // Update active tab button
        document.querySelectorAll('.spec-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Update content
        document.querySelectorAll('.spec-content').forEach(c => c.classList.remove('active'));
        document.querySelector(`.spec-content[data-content="${targetTab}"]`).classList.add('active');
    });
});