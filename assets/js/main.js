        const BUSINESS_WA_NUMBER = '27764459919';
        const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/mbonibhilaprojects@gmail.com';

        const serviceSelect = document.getElementById('custService');
        const shuttleFields = document.getElementById('shuttleFields');
        const quoteForm = document.getElementById('quoteForm');
        const formAlert = document.getElementById('formAlert');
        const mainNavEl = document.getElementById('mainNav');

        const galleryImages = {
            carpentry: [
                'assets/carpentry/476803489_1148726916955360_4880871600363278779_n.jpg',
                'assets/carpentry/476825671_1149210123573706_6225936045309904797_n.jpg',
                'assets/carpentry/483653948_1022343059915257_5737679431977410133_n.jpg',
                'assets/carpentry/484089952_1028738625942367_8684362692132394004_n.jpg',
                'assets/carpentry/485176887_1030482632434633_6430796008230933658_n.jpg',
                'assets/carpentry/485389863_1030251555791074_2573322854526429251_n.jpg',
                'assets/carpentry/485615328_1031362652346631_3209474723610477099_n.jpg',
                'assets/carpentry/485690958_1031355205680709_65619481904991649_n.jpg',
                'assets/carpentry/485694520_1031355285680701_7657308993352528087_n.jpg',
                'assets/carpentry/485845233_1030251329124430_1378746310536951220_n.jpg',
                'assets/carpentry/486054563_1031362929013270_9063359196410782427_n.jpg',
                'assets/carpentry/capenry08.jpg',
                'assets/carpentry/capentry009.jpg',
                'assets/carpentry/caperntryPro03i.jpg',
                'assets/carpentry/caperntryPro04i.jpg',
                'assets/carpentry/caperntryPro05i.jpg',
                'assets/carpentry/caperntryPro06i.jpg',
                'assets/carpentry/caperntryPro07i.jpg'
            ],
            shuttle: [
                'assets/shuttle/567682088_1196295835853311_7146456599269066984_n.jpg'
            ],
            decor: [
                'assets/decor/486400787_1035700658579497_3594111746271637214_n.jpg',
                'assets/decor/486488333_1035700628579500_1738471841491754970_n.jpg',
                'assets/decor/486609286_1035682405247989_7117424085850055771_n.jpg',
                'assets/decor/486621525_1035682325247997_6347406339362342365_n.jpg',
                'assets/decor/486632656_1035700661912830_2485888987702739662_n.jpg',
                'assets/decor/486645454_1035700621912834_1816321786560259882_n.jpg',
                'assets/decor/486795433_1035700488579514_3453146474800119600_n.jpg',
                'assets/decor/487113130_1035682531914643_3581731623734484042_n.jpg',
                'assets/decor/deco01.jpg',
                'assets/decor/deco03.jpg'
            ]
        };

        document.querySelectorAll('.gallery-slot[data-gallery]').forEach((slot) => {
            const category = slot.dataset.gallery;
            const images = galleryImages[category] || [];
            if (!images.length) return;

            const slideshow = document.createElement('div');
            slideshow.className = 'gallery-slideshow';

            images.forEach((src, index) => {
                const image = document.createElement('img');
                image.className = `gallery-slide${index === 0 ? ' active' : ''}`;
                image.src = src;
                image.alt = `${slot.dataset.category} project ${index + 1}`;
                image.loading = index === 0 ? 'eager' : 'lazy';
                slideshow.appendChild(image);
            });

            slot.insertBefore(slideshow, slot.querySelector('.gallery-caption'));

            if (images.length > 1) {
                let currentIndex = 0;
                const slides = Array.from(slideshow.querySelectorAll('.gallery-slide'));

                const showSlide = (nextIndex) => {
                    slides[currentIndex].classList.remove('active');
                    currentIndex = (nextIndex + slides.length) % slides.length;
                    slides[currentIndex].classList.add('active');
                };

                const controls = document.createElement('div');
                controls.className = 'gallery-controls';
                controls.innerHTML = '<button type="button" class="gallery-control" aria-label="Previous image">&lsaquo;</button><button type="button" class="gallery-control" aria-label="Next image">&rsaquo;</button>';
                controls.children[0].addEventListener('click', () => showSlide(currentIndex - 1));
                controls.children[1].addEventListener('click', () => showSlide(currentIndex + 1));
                slideshow.appendChild(controls);

                let timer = window.setInterval(() => showSlide(currentIndex + 1), 4000);
                slot.addEventListener('mouseenter', () => window.clearInterval(timer));
                slot.addEventListener('mouseleave', () => {
                    timer = window.setInterval(() => showSlide(currentIndex + 1), 4000);
                });
            }
        });

        function closeMobileMenu() {
            const bsCollapse = bootstrap.Collapse.getInstance(mainNavEl);
            if (bsCollapse) bsCollapse.hide();
        }

        function toggleShuttleFields() {
            const isShuttle = serviceSelect.value === 'Shuttles & Rentals';
            shuttleFields.classList.toggle('d-none', !isShuttle);
        }

        serviceSelect.addEventListener('change', toggleShuttleFields);

        function selectServiceAndScroll(serviceName) {
            serviceSelect.value = serviceName;
            toggleShuttleFields();
            document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
        }

        function buildFormattedWhatsAppUrl() {
            const name = document.getElementById('custName').value.trim();
            const phone = document.getElementById('custPhone').value.trim();
            const email = document.getElementById('custEmail').value.trim();
            const service = serviceSelect.value;
            const location = document.getElementById('custLocation').value.trim();
            const message = document.getElementById('custMessage').value.trim();

            const lines = [
                'Hello Mboni Bhila Projects,',
                '',
                '*New Website Inquiry*',
                `Name: ${name}`,
                `Phone: ${phone}`,
                email ? `Email: ${email}` : null,
                `Service: ${service}`,
                location ? `Area: ${location}` : null
            ];

            if (service === 'Shuttles & Rentals') {
                const pickup = document.getElementById('shuttlePickup').value.trim();
                const dropoff = document.getElementById('shuttleDropoff').value.trim();
                const date = document.getElementById('shuttleDate').value;
                const passengers = document.getElementById('shuttlePassengers').value.trim();
                if (pickup) lines.push(`Pickup: ${pickup}`);
                if (dropoff) lines.push(`Drop-off: ${dropoff}`);
                if (date) lines.push(`Date: ${date}`);
                if (passengers) lines.push(`Passengers: ${passengers}`);
            }

            lines.push(`Details: ${message}`);

            const text = lines.filter(Boolean).join('\n');
            return `https://wa.me/${BUSINESS_WA_NUMBER}?text=${encodeURIComponent(text)}`;
        }

        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const sendButton = document.getElementById('sendRequestBtn');

            formAlert.className = 'alert d-none small mb-3';

            const whatsappWindow = window.open(buildFormattedWhatsAppUrl(), '_blank');
            if (whatsappWindow) whatsappWindow.opener = null;
            const payload = {
                _subject: `New Inquiry (${serviceSelect.value}) — Mboni Bhila Projects`,
                _template: 'table',
                name: document.getElementById('custName').value.trim(),
                phone: document.getElementById('custPhone').value.trim(),
                email: document.getElementById('custEmail').value.trim() || 'Not provided',
                service: serviceSelect.value,
                area: document.getElementById('custLocation').value.trim() || 'Not specified',
                message: document.getElementById('custMessage').value.trim()
            };

            if (serviceSelect.value === 'Shuttles & Rentals') {
                payload.pickup = document.getElementById('shuttlePickup').value.trim() || 'Not specified';
                payload.dropoff = document.getElementById('shuttleDropoff').value.trim() || 'Not specified';
                payload.trip_date = document.getElementById('shuttleDate').value || 'Not specified';
                payload.passengers = document.getElementById('shuttlePassengers').value.trim() || 'Not specified';
            }

            sendButton.disabled = true;
            sendButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

            try {
                const res = await fetch(FORMSUBMIT_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    formAlert.textContent = whatsappWindow
                        ? 'Email sent. WhatsApp opened with your request; press Send there to complete both.'
                        : 'Email sent, but WhatsApp could not be opened. Please use the WhatsApp contact link to send your request there too.';
                    formAlert.className = `alert ${whatsappWindow ? 'alert-success' : 'alert-warning'} small mb-3`;
                    quoteForm.reset();
                    toggleShuttleFields();
                } else {
                    formAlert.textContent = whatsappWindow
                        ? 'Could not send email. WhatsApp opened with your request; press Send there.'
                        : 'Could not send email or open WhatsApp. Please try again.';
                    formAlert.className = 'alert alert-danger small mb-3';
                }
            } catch (err) {
                formAlert.textContent = whatsappWindow
                    ? 'Network error sending email. WhatsApp opened with your request; press Send there.'
                    : 'Network error sending email, and WhatsApp could not be opened. Please try again.';
                formAlert.className = 'alert alert-danger small mb-3';
            } finally {
                sendButton.disabled = false;
                sendButton.innerHTML = '<i class="bi bi-send me-2"></i>Send via Email &amp; WhatsApp';
            }
        });
