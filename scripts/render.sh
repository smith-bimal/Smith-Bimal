set -eu
mkdir -p public/motion
render() {
  f=$1
  curl -fLsS --retry 2 "https://www.pexels.com/download/video/$2/" -o "/tmp/$f.mp4"
  case $f in wave|strings|aurora) gain=2.3;; *) gain=1.35;; esac
  ffmpeg -nostdin -loglevel error -y -threads 2 -i "/tmp/$f.mp4" -filter_complex_threads 1 -filter_complex "[0:v]trim=duration=10,scale=768:432:flags=lanczos,format=yuv420p,hue=s=0,eq=contrast=$gain:brightness=$(awk "BEGIN {print ($gain-1)/2}"),framerate=fps=60,trim=end_frame=600,settb=1/60,setpts=N,split=2[a][b];[a]trim=start_frame=48,setpts=PTS-STARTPTS,fps=60[tail];[b]trim=end_frame=48,setpts=PTS-STARTPTS,fps=60[head];[tail][head]xfade=transition=fade:duration=0.8:offset=8.4,format=yuv420p[out]" -map "[out]" -frames:v 552 -r 60 -c:v libx264 -threads 2 -crf 23 -preset fast -maxrate 680k -bufsize 750k -movflags +faststart public/motion/$f.mp4
  ffmpeg -nostdin -loglevel error -y -ss 3 -i public/motion/$f.mp4 -frames:v 1 -vf scale=240:136 -q:v 4 public/motion/$f.jpg
}
render matrix 33503696
render bubbles 35452455
render strings 33851724
render abstract 34127955
render binary 19808379
render wave 27980029
render aurora 28561463
