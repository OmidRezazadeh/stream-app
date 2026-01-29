import { Controller, Get, Res } from '@nestjs/common';

import ffmpeg = require('fluent-ffmpeg');

@Controller('telewebion-demo')
export class AppController {


  @Get('live')
  async streamFromUrl(@Res() res: any) {
    const videoUrl = "https://vjs.zencdn.net/v/oceans.mp4";

    ffmpeg.setFfmpegPath('C:\\ffmpeg\\bin\\ffmpeg.exe');

    res.set({
      'Content-Type': 'video/webm',
      'Transfer-Encoding': 'chunked',
      'Connection': 'keep-alive',
    });

    ffmpeg(videoUrl)
      .inputOptions([
        '-re',
        // حذف connect_timeout چون در نسخه شما خطا ایجاد می‌کند
      ])
      .format('webm')
      .videoCodec('libvpx')
      .audioCodec('libvorbis')
      .outputOptions([
        '-deadline realtime',
        '-cpu-used 2'
      ])
      .on('start', (cmd) => {
        console.log('استریم شروع شد!');
      })
      .on('error', (err) => {
        if (!err.message.includes('Output stream closed')) {
          console.error('FFmpeg Error:', err.message);
        }
      })
      .pipe(res, { end: true });

  }
}