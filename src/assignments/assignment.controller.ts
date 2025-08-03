import { Controller, Get, Param } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';

@Controller('assignments')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Get(':id')
  async getUserAssignments(@Param('id') id: string) {
    const userId = parseInt(id, 10);
    return this.assignmentsService.getAssignmentsByUserId(userId);
  }
}
