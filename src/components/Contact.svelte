<script lang="ts">
  const emailjs = (window as any).emailjs;

  let form: HTMLFormElement;
  let isSending = false;
  let buttonText = "SEND!!!";

  function handleFormSubmit() {
    isSending = true;
    buttonText = 'SENDING...';

    if (emailjs) {
        const serviceID = 'service_kmqa3uq';
        const templateID = 'template_g6xhi9h';

        emailjs.sendForm(serviceID, templateID, form)
            .then(() => {
                buttonText = 'SENT! :D';
                form.reset();
            }, (err: any) => {
                buttonText = 'ERROR :(';
                alert(JSON.stringify(err));
            }).finally(() => {
                setTimeout(() => {
                    isSending = false;
                    buttonText = "SEND!!!";
                }, 3000);
            });
    } else {
        console.error("EmailJS is not loaded");
        buttonText = 'ERROR :(';
        isSending = false;
    }
  }
</script>

<div class="contact-content">
    <div class="contact-grid-container">
        <div class="contact-left-column">
            <div class="contact-sub-window">
                <div class="window-title-bar">
                    <span>Wangsaff</span>
                    <div class="controls"><button>_</button><button>▢</button><button>X</button></div>
                </div>
                <div class="window-content-inner chat-content">
                    <div class="chat-bubble received">
                        <img src="/images/Blank-Profile.png" alt="guest" class="chat-avatar">
                        <span>How can I reach you out?</span>
                    </div>
                    <div class="chat-bubble sent">
                        <span>Just slide to my dm &lt;3 /Jk</span>
                        <img src="/images/Alienn.png" alt="Atha" class="chat-avatar">
                    </div>
                </div>
            </div>
            <div class="contact-sub-window">
                <div class="window-title-bar">
                    <span>Others</span>
                    <div class="controls"><button>_</button><button>▢</button><button>X</button></div>
                </div>
                <div class="window-content-inner others-content">
                    <p>I'm also available in:</p>
                    <div class="social-links-container">
                        <a href="https://www.linkedin.com/in/athaillah-dea-arkananta-556b7928a/" target="_blank"><img src="/images/linkedin.png" alt="LinkedIn"></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="contact-right-column">
            <div class="contact-sub-window email-form-window">
                <div class="window-title-bar">
                    <span>Email</span>
                    <div class="controls"><button>_</button><button>▢</button><button>X</button></div>
                </div>
                <div class="window-content-inner">
                    <form bind:this={form} on:submit|preventDefault={handleFormSubmit} class="email-form">
                        <img src="/images/globe.png" alt="globe icon" class="form-icon">
                        
                        <label for="name">Name</label>
                        <input type="text" id="name" name="name" class="retro-input" placeholder="Your Name here!" required>
                        
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" class="retro-input" placeholder="Your Email here!" required>

                        <label for="message">Message</label>
                        <textarea id="message" name="message" class="retro-input" placeholder="Your Message here!" rows="3" required></textarea>
                        
                        <div class="g-recaptcha" data-sitekey="6LeON3QrAAAAAIoqpbDCxej1RjutKNpdKEXSgUqC" style="margin: 10px auto;"></div>

                        <button type="submit" class="send-button" disabled={isSending}>
                            {buttonText}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>