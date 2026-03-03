import { IJournalEntry, Mood, VALID_MOODS, isMood } from '../model/JournalEntry.js'
import { IJournalRepository } from '../repository/JournalRespository.js'
import { Result, Err } from '../lib/result.js'
import { JournalError, InvalidContent, ValidationError, InvalidMood } from '../lib/errors.js'

export interface IJournalService {
  createEntry(content: string, mood?: string): Promise<Result<IJournalEntry, JournalError>>
  getEntry(id: string): Promise<Result<IJournalEntry, JournalError>>
  getEntries(): Promise<Result<IJournalEntry[], JournalError>>
  getEntriesByMood(mood: string): Promise<Result<IJournalEntry[], JournalError>>
  replaceEntry(id: string, content: string): Promise<Result<IJournalEntry, JournalError>>
  patchEntry(id: string, content: string): Promise<Result<IJournalEntry, JournalError>>
  deleteEntry(id: string): Promise<Result<null, JournalError>>
}

class JournalService implements IJournalService {
  constructor(private readonly repository: IJournalRepository) {}

  async createEntry(
    content: string,
    mood?: string,
  ): Promise<Result<IJournalEntry, JournalError>> {
    const normalized = content.trim()

    if (!normalized) {
      return Err(InvalidContent('Entry content is required.'))
    }

    if (normalized.length > 5000) {
      return Err(ValidationError('Entry content must be 5000 characters or fewer.'))
    }

    let validatedMood: Mood | undefined = undefined
    if (mood !== undefined && mood !== '') {
      if (!isMood(mood)) {
        return Err(InvalidMood(`"${mood}" is not a valid mood. Choose from: ${VALID_MOODS.join(', ')}`))
      }
      validatedMood = mood
    }

    return this.repository.add(normalized, validatedMood)
  }

  async getEntry(id: string): Promise<Result<IJournalEntry, JournalError>> {
    return this.repository.getById(id)
  }

  async getEntries(): Promise<Result<IJournalEntry[], JournalError>> {
    return this.repository.getAll()
  }

  async getEntriesByMood(mood: string): Promise<Result<IJournalEntry[], JournalError>> {
    if (!isMood(mood)) {
      return Err(InvalidMood(`"${mood}" is not a valid mood. Choose from: ${VALID_MOODS.join(', ')}`))
    }
    return this.repository.getByMood(mood)
  }

  async replaceEntry(
    id: string,
    content: string,
  ): Promise<Result<IJournalEntry, JournalError>> {
    return this.repository.replaceById(id, content)
  }

  async patchEntry(
    id: string,
    content: string,
  ): Promise<Result<IJournalEntry, JournalError>> {
    return this.repository.patchById(id, content)
  }

  async deleteEntry(id: string): Promise<Result<null, JournalError>> {
    return this.repository.deleteById(id)
  }
}

export function CreateJournalService(
  repository: IJournalRepository,
): IJournalService {
  return new JournalService(repository)
}