import submitForm from "./submitForm";

export default function App() {
  return (
    <form
      action='https://questions.greatfrontend.com/api/questions/contact-form'
      onSubmit={submitForm}
      method='POST'
      >
      <div>
        <label>Name: </label>
        <input id="name" name="name" type="text" placeholder="john" />
      </div>
      <div>
        <label>Email: </label>
        <input id="email" name="email" type="email" placeholder="john@gmail.com" />
      </div>
      <div>
        <label>Message: </label>
        <textarea id="message" name="message" placeholder="your message here..." />
      </div>
      <div>
       <button type="submit"> Send</button>
      </div>
    </form>
  );
}
