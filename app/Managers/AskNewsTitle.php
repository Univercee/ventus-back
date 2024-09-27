<?php

namespace App\Managers;

use Illuminate\Support\Facades\Validator;
use WeStacks\TeleBot\Handlers\RequestInputHandler;

class AskNewsTitle extends RequestInputHandler { 

  public function handle()
  {
      $data = $this->update->message()->toArray();
      $validator = Validator::make($data, [
          'text' => 'required|string|max:255'
      ]);

      if ($validator->fails()) {
          return $this->sendMessage([
              'text' => 'Invalid input!'
          ]);
      }

      $this->acceptInput();
      $name = $validator->validated()['text'];

      return $this->sendMessage([
          'text' => "Hello, $name!",
      ]);
  }
}
