<?php

namespace App\Managers;
use WeStacks\TeleBot\Handlers\CommandHandler;

class StartCommand extends CommandHandler { 
  protected static $aliases = [ '/start' ];
  protected static $description = 'Test command';

  public function handle()
  {
    AskNewsTitle::requestInput($this->bot, $this->update->user()->id);
    return $this->sendMessage([
        'text' => $this->update->user()->id
    ]);
  }
}
