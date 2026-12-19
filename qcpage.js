let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let image = document.querySelector("#image img");
let imageinput = document.querySelector("#image input");
let addImageText = document.querySelector("#addImageText");

// Updated to the active, high-performance multimodal Gemini endpoint
const Api_Url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=AIzaSyDaf3d2O__KGQWXIW3SeXy4_4TtycwBZsQ";

let user = {
    message: null,
    file: {
        mime_type: null,
        data: null
    }
};

async function generateResponse(aiChatBox) {
    let text = aiChatBox.querySelector(".ai-chat-area");
    
    let requestParts = [{ text: user.message }];
    if (user.file && user.file.data) {
        requestParts.push({
            inline_data: {
                mime_type: user.file.mime_type,
                data: user.file.data
            }
        });
    }

    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                parts: requestParts
            }]
        })
    };

    try {
        let response = await fetch(Api_Url, RequestOption);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(`API Error ${response.status}: ${errData.error?.message || response.statusText}`);
        }
        
        let data = await response.json();
        let rawResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to analyze the image. Please try again with a clearer photo.";
        
        // Cleanly format markdown headings, bold text, and line breaks
        let formatted = rawResponse
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>$1</em>")
            .replace(/\n/g, "<br>");

        text.innerHTML = formatted;
        
    } catch (error) {
        console.error("Diagnosis Error:", error);
        text.innerHTML = "Error connecting to AI analysis. Please check your network and try again.";
    } finally {
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
        image.src = `img.svg`;
        image.classList.remove("choose");
        user.file = { mime_type: null, data: null };
    }
}

function createChatBox(html, classes) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

function handlechatResponse(userMessage, isImagePrompt = false) {
    user.message = userMessage;
    let html = `<img src="img.svg" alt="" id="userImage" width="8%">
    <div class="user-chat-area">
      ${isImagePrompt ? "<em>Scanning Plant / Crop Image...</em>" : user.message}
      ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` : ""}
    </div>`;
    
    let userChatBox = createChatBox(html, "user-chat-box");
    chatContainer.appendChild(userChatBox);
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

    setTimeout(() => {
        let html = ` <img src="ai3.png" alt="" id="aiImage" width="10%">
        <div class="ai-chat-area">
            Analyzing plant image, please wait...
        </div>`;
        let aiChatBox = createChatBox(html, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox);
    }, 600);
}

imageinput.addEventListener("change", () => {
    const file = imageinput.files[0];
    if (!file) return;
    let reader = new FileReader();
    reader.onload = (e) => {
        let base64string = e.target.result.split(",")[1];
        user.file = {
            mime_type: file.type,
            data: base64string
        };
        image.src = `data:${user.file.mime_type};base64,${user.file.data}`;
        image.classList.add("choose");

        let fixedPrompt = "Please analyze this crop or plant image in detail:\n" +
            "1. Plant/Crop Identification (पिकाचे नाव)\n" +
            "2. Disease, Pest, or Deficiency Diagnosis (रोग/कीड/कमतरता निदान)\n" +
            "3. Recommended Treatment & Medicines/Sprays (उपाय व फवारणी औषधे)\n" +
            "4. Preventive Measures (खबरदारीचे उपाय)\n\n" +
            "Provide clear explanations in both English and Marathi so that farmers can easily understand. If the uploaded image is not a plant, crop, or leaf, politely ask the user to upload a clear photo of the crop or leaf.";
        
        handlechatResponse(fixedPrompt, true);
    };
    reader.readAsDataURL(file);
});

imagebtn.addEventListener("click", () => {
    imageinput.click();
});

if (addImageText) {
    addImageText.addEventListener("click", () => {
        imageinput.click();
    });
}
