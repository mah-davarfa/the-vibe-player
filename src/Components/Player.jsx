import React, { useState, useRef,useEffect } from 'react'


    const tracks=[
        {id:1 , title:"Merry-Christmas",artist:"United-States-Marine-Band",
                src:`${import.meta.env.BASE_URL}tracks/United-States-Marine-Band-We-Wish-You-a-Merry-Christmas.mp3`},
        {id:2 , title:"Merry-Christmas",artist:"YuraSoop",
                src:`${import.meta.env.BASE_URL}tracks/YuraSoop-Christmas-Background.mp3`},
        {id:3, title:"Synth Wave" ,artist:"HoliznaCCo", 
                src:`${import.meta.env.BASE_URL}tracks/HoliznaCC0-Auld-Lang-Syne-Synth-Wave.mp3`},
        {id:4 , title:"Synth Wave",artist:"HoliznaCCo",
                src:`${import.meta.env.BASE_URL}tracks/HoliznaCCo-God-Rest-Ye-Merry-Gentlemen-Synth-Wave.mp3`},
        {id:5 , title:"Synth Wave",artist:"HoliznaCCo",
                src:`${import.meta.env.BASE_URL}tracks/HoliznaCC0-Joy-To-The-World-Synth-Wave.mp3`},
        {id:6 , title:"Synth Wave",artist:"HoliznaCCo",
                src:`${import.meta.env.BASE_URL}tracks/HoliznaCC0-The-First-Noel-Synth-Wave.mp3`},
        {id:7 , title:"Synth Wave",artist:"HoliznaCCo",
                src:`${import.meta.env.BASE_URL}tracks/HoliznaCC0-We-Three-Kings-Synt-Wave.mp3`}

    ]
export const Player=()=>{
    
    const [isPlaying,setIsPlaying]= useState(false);
    const [track ,setTrack]= useState(tracks[0]);
    const [duration, setDuration] = useState(0); 
    const [seekValue, setSeekValue] = useState(0);

        const audioRef= useRef(null);
        const seekBarRef= useRef(null);
        const tracksLength=tracks.length;
        
       const safPlay=()=>{
        audioRef.current?.play().catch(()=>{})// at mount the browser gives error for .play() promise due to user interaction policies then catch prevent the error.

       }
        const handlePlay=()=>{
            safPlay();//Returns a promise start playing
            setIsPlaying(true);
        }
         const handlePause = ()=>{
            audioRef.current.pause();//pauses the playing audio
            setIsPlaying(false);
        }

       
        const handleNexttrack =()=>{
            
            let id=track.id;
            setTrack(()=>{
                const currentIndex = tracks.findIndex(t=>t.id===id)
                const nextTrack =tracks[(currentIndex+1) % tracksLength] //6 % 7 Find how many times 7 fits into 6 without going over:7 goes into 6 → 0 times->Remainder = 6 - 7*0 = 6
                return nextTrack
            })
           if(!isPlaying){
            setDuration(0)
            setSeekValue(0)
        }
        }
        
        const handlePreTrack =()=>{
           
            let id=track.id;
            setTrack(()=>{
                const currentIndex = tracks.findIndex(t=>t.id===id)
                const nextTrack =tracks[((currentIndex-1)+tracksLength) % tracksLength] 
                return nextTrack
            })
           if(!isPlaying){
            setDuration(0)
            setSeekValue(0)
        }  
        }
        useEffect(()=>{
            if(isPlaying){
            audioRef.current.load();  //load the new track want the browser to reinitialize the media.
            safPlay();
            setDuration(audioRef.current?.duration);//duration representing the total length of the media in seconds
            } else { return}

            
        },[track])

        useEffect(()=>{
           if(isPlaying){
              audioRef.current.onloadedmetadata=()=>{//.onloadedmetadata :Event handler that fires when the browser has loaded metadata 
              setDuration(audioRef.current?.duration);
              }
              audioRef.current.ontimeupdate=()=>{//ontimeupdate: Event handler that fires repeatedly as the playback position
              setSeekValue( audioRef.current?.currentTime);//- .currentTimeIt represents the current playback position of the media
              } }else{return}
                   
              return  ()=>{
                          audioRef.current.onloadedmetadata = null;
                          audioRef.current.ontimeupdate = null;
                        }
        },[isPlaying]);

        const handleSeek=(e)=>{
            const newTime= e.target.value;
            audioRef.current.currentTime=newTime;
            setSeekValue(newTime);

        }
        useEffect(()=>{   //.onended is an event handler that fires when the media (audio or video) has finished playing to the end.

                const audio = audioRef.current;
                if (!audio) return;

                const handleEnded = () => {
                    setIsPlaying(false);
                    setSeekValue(0);
                };
               
                audio.onended = handleEnded;

                return () => {
                    audio.onended = null;
                };
             }, []);

        
            const formatTime = (seconds) => {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
            };




    return(
     <>
     <div className="player-body">
         <h1>The Vibe Player</h1>
        
            <div className='img-div'>
                <img src={`${import.meta.env.BASE_URL}image/download.jpg`} className="song-img" />
               
            </div>
            <div className='btn'>
                <audio ref={audioRef} src={track.src} ></audio>        
                <button  onClick={handlePreTrack}>{"<<"}prev-Track</button>
                <button
                onClick= {isPlaying? handlePause:handlePlay }>
                    {!isPlaying ? <i className="fa fa-play"></i>:<i className="fa fa-pause"></i>}
                </button>
                <button  onClick={handleNexttrack}>next-Track{">>"}</button>
            </div>
            <input
             onChange={handleSeek} 
             ref={seekBarRef}
              type="range"  
              step="0.01"
              max={duration || "0 "} 
              value={seekValue}
              className='seek-bar'/>
              <p>{`Current playback time: ${formatTime(seekValue)}`}</p>

            <div className="track-meta">
                
                <p> track: {track.id}</p>
                <p> Title: {track.title}</p>
                <p> Artist: {track.artist}</p>
                <p>Genre: Synthwave / Christmas /Mix</p>
            </div>

       </div>
      
     </>
    )
}