const API_KEY = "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";

const input = document.getElementById("user-input");

input.addEventListener("keypress", function(e){

  if(e.key === "Enter"){
    sendMessage();
  }

});

async function sendMessage(){

  const chatBox = document.getElementById("chat-box");

  const userText = input.value;

  if(userText === "") return;

  chatBox.innerHTML += `
    <div class="message user">
      ${userText}
    </div>
  `;

  input.value = "";

  chatBox.innerHTML += `
    <div class="message bot typing" id="typing">
      AI is typing...
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;

  try{

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method:"POST",

        headers:{
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          model:"openai/gpt-4o-mini",

          messages:[
            {
              role:"user",
              content:userText
            }
          ]

        })

      }
    );

    const data = await response.json();

    document.getElementById("typing").remove();

    const botReply =
      data.choices[0].message.content;

    chatBox.innerHTML += `
      <div class="message bot">
        ${botReply}
      </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

  }

  catch(error){

    document.getElementById("typing").remove();

    chatBox.innerHTML += `
      <div class="message bot">
        Error aa gaya
      </div>
    `;

  }

}