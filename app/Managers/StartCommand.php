<?php

namespace App\Managers;
use WeStacks\TeleBot\Handlers\CommandHandler;

class StartCommand extends CommandHandler { 
  protected static $aliases = [ '/start' ];
  protected static $description = 'Send "/start" to get "Hello, World!"';

  public function trigger(): bool
  {
      return true;
  }

  public function handle()
  {
    return $this->sendMessage([
        'text' => 'Hello, World!'
    ]);
  }
}
