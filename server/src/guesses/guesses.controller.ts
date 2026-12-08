import { Body, Controller, Post } from '@nestjs/common';
import { CreateGuessDto } from './dto/create-guess.dto';
import { GuessesService } from './guesses.service';

@Controller('guesses')
export class GuessesController {
  constructor(private guessesService: GuessesService) {}

  @Post()
  create(@Body() dto: CreateGuessDto) {
    return this.guessesService.create(dto);
  }
}
