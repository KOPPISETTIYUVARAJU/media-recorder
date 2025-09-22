let video = document.querySelector('video');
let recordBtnCont = document.querySelector(".record-btn-cont");
let recordBtn = document.querySelector(".record-btn");
recordBtn.classList.remove("scale-record");
let captureBtnCont = document.querySelector(".capture-btn-cont");
let captureBtn = document.querySelector(".capture-btn");
captureBtn.classList.remove("scale-capture")
let recorder;
let recordFlag = false;
let chunks = [];
let constraints = {
    audio:false,
    video:true, 
}
navigator.mediaDevices.getUserMedia(constraints)
.then((stream)=>{
    console.log(stream);
    video.srcObject = stream;
    recorder = new MediaRecorder(stream);
    recorder.addEventListener("start",(e)=>{
        chunks = [];
        
    })
    recorder.addEventListener("dataavailable",(e)=>{
        chunks.push(e.data);
    })
    recorder.addEventListener("stop",(e)=>{
        let blob = new Blob(chunks,{type:'video/mp4'});
        console.log(blob);
        let videoURL = URL.createObjectURL(blob);
        let a = document.createElement('a');
        a.href = videoURL;
        a.download = "stream.mp4";
        a.click();
        recordBtn.classList.remove("scale-record");

    })
    recordBtn.addEventListener("click",(e)=>{
        if (!recorder) return;
        recordFlag = !recordFlag;
        if (recordFlag){
            recordBtn.classList.add("scale-record");
            recorder.start();
            
        } else{
            recorder.stop();
        }
    })
})


captureBtnCont.addEventListener("click",(e)=>{
    captureBtn.classList.add("scale-capture")

    if (video.readyState < 2) { // HAVE_CURRENT_DATA
        console.warn("Video not ready yet!");
        return;
    }

    let canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    let imageUrl = canvas.toDataURL("image/jpeg");
    let tool = canvas.getContext("2d");
    tool.drawImage(video,0,0,canvas.width,canvas.height);

    let a = document.createElement("a");
    a.href = imageUrl;
    a.download = "Image.jpeg";
    a.click();

    setTimeout(()=>{
        captureBtn.classList.remove("scale-capture")
    },500)
})
video.addEventListener("loadeddata", () => {
    captureBtnCont.disabled = false; // enable capture button once video is ready
});


