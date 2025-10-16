import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-contact',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contact = {
    name: 'Shobana S',
    phone: '+91 8754717070',
    email: 'shobisundaram2001@gmail.com',
    location: 'Madurai, India',
    github: 'https://github.com/shobisundaram',
    linkedin: 'https://www.linkedin.com/in/shobi-sundaram-038a7a235'
  };
  formData = {
    name: '',
    email: '',
    message: ''
  };

  sendEmail(event: Event, form: NgForm) {
    event.preventDefault();

    // ✅ Check if form is valid
    if (!form.valid) {
      alert('⚠️ Please fill all fields before sending.');
      return;
    }

    // ✅ Proceed with EmailJS
    emailjs
      .send(
        'service_nol039y',   // your service ID
        'template_im8w2ye',  // your template ID
        this.formData,
        'uV6OZW8qUgVxee7ne'  // your public key
      )
      .then(
        () => {
          alert('✅ Message sent successfully!');
          form.resetForm(); // resets Angular form + bound model
        },
        (error) => {
          console.error('EmailJS Error:', error);
          alert('❌ Failed to send message. Please try again.');
        }
      );
  }

}