export const UPLOAD_STATUS = {
  EMPTY: 'empty',
  SELECTED: 'selected',
  UPLOADING: 'uploading',
  FAILED: 'failed',
}

export const VIEW = {
  UPLOAD: 'upload',
  PROCESSING: 'processing',
}

export const PIPELINE_STEP = {
  UPLOADED: 'uploaded',
  PROCESSING: 'processing',
  READY: 'ready_for_review',
}

const initialState = {
  view: VIEW.UPLOAD,
  uploadStatus: UPLOAD_STATUS.EMPTY,
  selectedFile: null,
  validationError: null,
  uploadError: null,
  processingEndsAt: null,
  pipelineStep: PIPELINE_STEP.UPLOADED,
}

export function getInitialUploadState() {
  return { ...initialState }
}

export function uploadReducer(state, action) {
  switch (action.type) {
    case 'SELECT_FILE': {
      if (state.uploadStatus === UPLOAD_STATUS.UPLOADING) return state
      if (action.error) {
        return {
          ...state,
          view: VIEW.UPLOAD,
          uploadStatus: UPLOAD_STATUS.EMPTY,
          selectedFile: null,
          validationError: action.error,
          uploadError: null,
        }
      }
      return {
        ...state,
        view: VIEW.UPLOAD,
        uploadStatus: UPLOAD_STATUS.SELECTED,
        selectedFile: action.file,
        validationError: null,
        uploadError: null,
      }
    }
    case 'CLEAR_FILE':
      return {
        ...state,
        view: VIEW.UPLOAD,
        uploadStatus: UPLOAD_STATUS.EMPTY,
        selectedFile: null,
        validationError: null,
        uploadError: null,
      }
    case 'UPLOAD_START':
      return {
        ...state,
        uploadStatus: UPLOAD_STATUS.UPLOADING,
        uploadError: null,
      }
    case 'UPLOAD_SUCCESS':
      return {
        ...state,
        view: VIEW.PROCESSING,
        uploadStatus: UPLOAD_STATUS.SELECTED,
        uploadError: null,
        processingEndsAt: action.endsAt,
        pipelineStep: PIPELINE_STEP.PROCESSING,
      }
    case 'UPLOAD_FAIL':
      return {
        ...state,
        view: VIEW.UPLOAD,
        uploadStatus: UPLOAD_STATUS.FAILED,
        uploadError: action.message,
      }
    case 'RETRY':
      return {
        ...state,
        view: VIEW.UPLOAD,
        uploadStatus: state.selectedFile
          ? UPLOAD_STATUS.SELECTED
          : UPLOAD_STATUS.EMPTY,
        uploadError: null,
      }
    case 'PIPELINE_READY':
      return {
        ...state,
        pipelineStep: PIPELINE_STEP.READY,
      }
    default:
      return state
  }
}
