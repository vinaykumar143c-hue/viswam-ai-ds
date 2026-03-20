document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation Logic --- //
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    // Toggle Mobile Menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close Mobile Menu on Link Click
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto'; // allow scrolling again
        });
    });

    // Navbar Scroll Effect & Active Link Highlight
    const sections = document.querySelectorAll('section, header');
    
    window.addEventListener('scroll', () => {
        // Navbar styling on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Subject Requirements Setup --- //
    const semesters = [
        {
            num: 3,
            title: "3rd Semester",
            subjects: [
                "DM & GT",
                "UHV",
                "Database Management Systems",
                "Advanced Data Structures and Algorithms Analysis",
                "Object Oriented Programming through Java",
                "Advanced Data Structures and Algorithms Analysis Lab",
                "Object Oriented Programming through Java Lab",
                "Python Programming"
            ]
        },
        {
            num: 4,
            title: "4th Semester",
            subjects: [
                "Introduction to Data Science",
                "Principles of Artificial Intelligence",
                "Organizational Behavior",
                "Digital Logic & Computer Organization",
                "Statistical Methods for Data Science",
                "Design Thinking and Innovation",
                "Full Stack Development Lab",
                "Digital Signal Processing Lab",
                "Artificial Intelligence Lab"
            ]
        },
        {
            num: 5,
            title: "5th Semester",
            subjects: ["Deep Learning", "Computer Networks", "Data Mining & Warehousing", "Web Technologies"]
        },
        {
            num: 6,
            title: "6th Semester",
            subjects: ["Natural Language Processing", "Big Data Analytics", "Cloud Computing", "Software Engineering"]
        },
        {
            num: 7,
            title: "7th Semester",
            subjects: ["Computer Vision", "Reinforcement Learning", "AI Ethics and Policy", "Internet of Things"]
        },
        {
            num: 8,
            title: "8th Semester",
            subjects: ["Major Project", "Blockchain Technology", "Advanced Robotics", "Industrial Internship"]
        }
    ];

    const accordionContainer = document.getElementById('accordion-container');

    // SVG Icons for buttons
    const downloadIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>`;
    const paperIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>`;
    const modelIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>`;

    // Render Accordion
    semesters.forEach((sem, index) => {
        const card = document.createElement('div');
        card.className = `semester-card ${index === 0 ? 'active' : ''}`;
        
        // Header HTML
        const header = document.createElement('div');
        header.className = 'semester-header';
        header.innerHTML = `
            <div class="semester-title">
                <div class="sem-number">S${sem.num}</div>
                <h3>${sem.title}</h3>
            </div>
            <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </div>
        `;
        
        // Body HTML
        const body = document.createElement('div');
        body.className = 'semester-body';
        
        let subjectsHtml = '<div class="subject-list">';
        sem.subjects.forEach(sub => {
            subjectsHtml += `
                <div class="subject-item">
                    <h4>${sub}</h4>
                    <div class="resource-buttons">
                        <button class="btn btn-primary" onclick="window.openNotesPanel('${sub}')">
                            ${downloadIcon} Download Notes
                        </button>
                        <button class="btn btn-secondary" onclick="alert('Viewing Previous Papers for ${sub}')">
                            ${paperIcon} Previous Question Papers
                        </button>
                        <button class="btn btn-outline" onclick="alert('Opening Model Papers for ${sub}')">
                            ${modelIcon} Model Papers
                        </button>
                    </div>
                </div>
            `;
        });
        subjectsHtml += '</div>';
        body.innerHTML = subjectsHtml;
        
        card.appendChild(header);
        card.appendChild(body);
        accordionContainer.appendChild(card);
        
        // Accordion functionality with smooth animation
        header.addEventListener('click', () => {
            const isActive = card.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.semester-card').forEach(c => {
                c.classList.remove('active');
                c.querySelector('.semester-body').style.maxHeight = null;
            });
            
            // If it wasn't active, open it
            if (!isActive) {
                card.classList.add('active');
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
        
        // Initialize max-height for the first active one
        if (index === 0) {
            // A bit of delay to allow DOM render before getting scrollHeight
            setTimeout(() => {
                body.style.maxHeight = body.scrollHeight + "px";
            }, 100);
        }
    });

    // Resize event to readjust max-height for active accordions
    window.addEventListener('resize', () => {
        const activeCard = document.querySelector('.semester-card.active .semester-body');
        if (activeCard) {
            activeCard.style.maxHeight = 'none'; // reset to calculate properly
            activeCard.style.maxHeight = activeCard.scrollHeight + "px";
        }
    });
});

// --- Notes Modal Logic & State ---
window.subjectNotesData = {};
const unitsList = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"];

function getSubjectData(subjectName) {
    if (!window.subjectNotesData[subjectName]) {
        window.subjectNotesData[subjectName] = {};
        
        if (subjectName === "Introduction to Data Science") {
            window.subjectNotesData[subjectName] = {
                "Unit 1": [ { name: "Introduction to Unit 1 Notes.pdf", id: 1, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/DATA%20SCIENCE%20Unit-1%20Notes%20(1).pdf?alt=media&token=3de2d6fd-89a4-4c4d-958c-778471e723f7" } ],
                "Unit 2": [ { name: "Data Science Unit 2 Notes.pdf", id: 2, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/data%20science%20unit%202.pdf?alt=media&token=3d09182f-8d13-48b0-8da8-a20ae7920ea5" } ],
                "Unit 3": [ { name: "Data Science Unit 3 Notes.pdf", id: 3, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/Data%20Science%20%20Unit-3%20Notes%20(1).pdf?alt=media&token=74c7adca-bd18-4f89-b7d2-29b16db16f3a" } ],
                "Unit 4": [ { name: "Data Science Unit 4 Notes.pdf", id: 4, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/Data%20Science%20%20Unit-4%20Notes%20(1).pdf?alt=media&token=634fd5bd-6dc2-46c0-9a12-7fd9c3b23637" } ],
                "Unit 5": [ { name: "Data Science Unit 5 Notes.pdf", id: 5, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/Data%20Science%20%20Unit-5%20Notes%20(1).pdf?alt=media&token=c10b3eab-e274-4016-b172-d992196f8b00" } ]
            };
        } else if (subjectName === "Principles of Artificial Intelligence") {
            window.subjectNotesData[subjectName] = {
                "Unit 1": [ { name: "PAI Unit 1 Notes.pdf", id: 11, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/PAI%2FP_AI%20UNIT-1.pdf?alt=media&token=1f78ec75-3336-4bf1-83a9-3ebea2993a4a" } ],
                "Unit 2": [ { name: "PAI Unit 2 Notes.pdf", id: 12, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/PAI%2FAI%20UNIT-2.pdf?alt=media&token=27741c23-28ac-428a-aaa3-bdad143102cd" } ],
                "Unit 3": [ { name: "PAI Unit 3 Notes.pdf", id: 13, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/PAI%2FAI%20unit-3..pdf?alt=media&token=b489321d-4278-4d05-8293-b8a204631525" } ],
                "Unit 4": [ { name: "PAI Unit 4 Notes.pdf", id: 14, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/PAI%2FAI%20UNIT-4..pdf?alt=media&token=e20f315f-8fd1-407f-ad43-8a7df27153e8" } ],
                "Unit 5": [ { name: "PAI Unit 5 Notes.pdf", id: 15, url: "https://firebasestorage.googleapis.com/v0/b/notes-webiste.firebasestorage.app/o/PAI%2FAI%20UNIT-5.pdf?alt=media&token=972c0a6d-9425-499b-97d9-7b7cf629add2" } ]
            };
        } else {
            unitsList.forEach(u => {
                window.subjectNotesData[subjectName][u] = [
                    { name: u + " Notes.pdf", id: Date.now() + Math.random(), url: "#" },
                    { name: u + " Important Questions.pdf", id: Date.now() + Math.random() + 1, url: "#" }
                ];
            });
        }
    }
    return window.subjectNotesData[subjectName];
}

window.currentActiveSubject = null;
window.isAdminMode = false;

window.openNotesPanel = function(subjectName) {
    window.currentActiveSubject = subjectName;
    const modal = document.getElementById('notes-modal');
    const title = document.getElementById('modal-subject-title');
    title.textContent = subjectName + " - Notes";
    
    // reset toggle and admin state
    const adminToggle = document.getElementById('admin-mode-toggle');
    if (adminToggle) adminToggle.checked = false;
    window.isAdminMode = false;
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Slight delay for transition
    setTimeout(() => {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        modal.querySelector('div').classList.remove('scale-95');
        modal.querySelector('div').classList.add('scale-100');
    }, 10);
    
    renderUnitsAccordion();
}

function closeNotesPanel() {
    const modal = document.getElementById('notes-modal');
    if (!modal) return;
    modal.classList.remove('opacity-100', 'pointer-events-auto');
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.querySelector('div').classList.remove('scale-100');
    modal.querySelector('div').classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
    // Modal events
    const modal = document.getElementById('notes-modal');
    const closeBtn = document.getElementById('close-modal');
    const adminToggle = document.getElementById('admin-mode-toggle');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeNotesPanel);
    }
    
    // Close on click outside modal content
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeNotesPanel();
        });
    }

    if (adminToggle) {
        adminToggle.addEventListener('change', (e) => {
            window.isAdminMode = e.target.checked;
            renderUnitsAccordion();
        });
    }
});

// Render the units accordion inside modal
window.renderUnitsAccordion = function() {
    const container = document.getElementById('units-accordion-container');
    if (!container) return;
    
    const data = getSubjectData(window.currentActiveSubject);
    let html = '';
    
    unitsList.forEach((unit, index) => {
        const files = data[unit] || [];
        
        // List of files HTML
        let filesHtml = '';
        if (files.length === 0) {
            filesHtml = `<div class="text-gray-400 italic py-3 px-4 text-sm bg-black/20 rounded-lg border border-white/5">No files uploaded yet for this unit.</div>`;
        } else {
            files.forEach(file => {
                filesHtml += `
                    <div class="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors group">
                        <div class="flex items-center gap-3 overflow-hidden">
                            <div class="bg-red-500/10 p-2 rounded text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                            </div>
                            <a href="${file.url || '#'}" target="_blank" class="text-gray-200 font-medium text-sm md:text-base cursor-pointer group-hover:text-white truncate decoration-transparent hover:underline" title="${file.name}">${file.name}</a>
                        </div>
                        <div class="flex items-center gap-2 ml-4 shrink-0">
                            ${window.isAdminMode ? `
                                <button onclick="window.deleteFile('${unit}', ${file.id})" class="text-red-400 hover:text-red-300 hover:bg-red-400/20 p-2 rounded-lg transition-colors border border-transparent hover:border-red-500/30 cursor-pointer" title="Delete File">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                                </button>
                            ` : ''}
                            <button onclick="window.downloadFile('${file.name}', '${file.url || '#'}')" class="bg-gradient-to-r from-[#3973fa] to-[#1d4ed8] hover:from-blue-500 hover:to-blue-700 text-white p-2 px-4 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 border border-blue-400/30 hover:shadow-[0_0_15px_rgba(57,115,250,0.4)] cursor-pointer" title="Download">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
                                <span class="hidden sm:inline text-sm font-medium">Download</span>
                            </button>
                        </div>
                    </div>
                `;
            });
        }
        
        let adminUploadHtml = '';
        if (window.isAdminMode) {
            adminUploadHtml = `
            <div class="mt-4 pt-4 border-t border-white/10">
                <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                    <input type="file" id="upload-input-${index}" class="hidden" multiple accept="application/pdf" onchange="window.handleFileUpload(event, '${unit}')">
                    <button onclick="document.getElementById('upload-input-${index}').click()" class="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50 px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_10px_rgba(16,185,129,0.1)] cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                        Upload PDF files
                    </button>
                    <span class="text-xs text-gray-500">Allows multiple PDF files</span>
                </div>
            </div>
            `;
        }

        const isFirst = index === 0;
        const stateClassList = isFirst ? 'max-h-[2000px] opacity-100 py-4 mt-2' : 'max-h-0 opacity-0 py-0 mt-0';
        const rotateClass = isFirst ? 'rotate-180 text-white' : '';
        
        html += `
        <div class="border border-white/10 rounded-xl bg-black/40 overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.2)] hover:border-white/20 transition-colors">
            <button class="w-full text-left px-5 py-4 flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors focus:outline-none cursor-pointer border-0" onclick="window.toggleUnitAccordion(this, ${index})">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-[#00e1ff]/10 text-[#00e1ff] flex items-center justify-center font-bold text-sm border border-[#00e1ff]/20">U${index+1}</div>
                    <span class="font-semibold text-lg text-white font-['Outfit']">${unit}</span>
                </div>
                <div class="flex items-center gap-3">
                    <span class="bg-white/10 px-2 py-1 rounded text-xs text-gray-300 font-medium">${files.length} file${files.length !== 1 ? 's' : ''}</span>
                    <svg id="unit-icon-${index}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 text-gray-400 transition-transform duration-300 ${rotateClass}">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </div>
            </button>
            <div id="unit-content-${index}" class="transition-all duration-300 ease-in-out px-5 overflow-hidden ${stateClassList} bg-black/20 border-t border-transparent">
                <div class="space-y-3">
                    ${filesHtml}
                </div>
                ${adminUploadHtml}
            </div>
        </div>
        `;
    });
    
    container.innerHTML = html;
}

window.toggleUnitAccordion = function(btnElement, index) {
    const content = document.getElementById(`unit-content-${index}`);
    const icon = document.getElementById(`unit-icon-${index}`);
    
    // We update class list to handle animation smoothly
    if (content.classList.contains('max-h-0')) {
        // Open it
        content.classList.remove('max-h-0', 'py-0', 'opacity-0', 'mt-0');
        content.classList.add('max-h-[2000px]', 'py-4', 'opacity-100', 'mt-2');
        content.classList.replace('border-transparent', 'border-white/5');
        icon.classList.add('rotate-180', 'text-white');
    } else {
        // Close it
        content.classList.add('max-h-0', 'py-0', 'opacity-0', 'mt-0');
        content.classList.remove('max-h-[2000px]', 'py-4', 'opacity-100', 'mt-2');
        content.classList.replace('border-white/5', 'border-transparent');
        icon.classList.remove('rotate-180', 'text-white');
    }
}

window.handleFileUpload = function(event, unitName) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    const subjectData = getSubjectData(window.currentActiveSubject);
    
    for(let i = 0; i < files.length; i++) {
        // Mock add
        subjectData[unitName].push({
            name: files[i].name,
            id: Date.now() + Math.random() + i
        });
    }
    
    // Re-render
    renderUnitsAccordion();
    
    // reset input
    event.target.value = '';
}

window.deleteFile = function(unitName, fileId) {
    if(!confirm('Are you sure you want to delete this file?')) return;
    
    const subjectData = getSubjectData(window.currentActiveSubject);
    subjectData[unitName] = subjectData[unitName].filter(f => f.id !== fileId);
    
    renderUnitsAccordion();
}

window.downloadFile = function(fileName, fileUrl) {
    if (!fileUrl || fileUrl === '#') {
        alert('Simulating download of: ' + fileName);
        return;
    }
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
