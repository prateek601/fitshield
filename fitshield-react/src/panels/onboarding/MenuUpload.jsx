import { useRef, useState } from 'react'
import { formatBytes } from '../../utils/formatBytes'
import { MENU_ACCEPT_ATTR } from './validateMenuFile'
import { UPLOAD_STATUS } from './uploadReducer'
import styles from './OnboardingPanel.module.css'

export default function MenuUpload({
  uploadStatus,
  selectedFile,
  validationError,
  uploadError,
  onFileSelect,
  onUpload,
  onRetry,
}) {
  const inputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)

  const isUploading = uploadStatus === UPLOAD_STATUS.UPLOADING
  const isFailed = uploadStatus === UPLOAD_STATUS.FAILED
  const hasFile = Boolean(selectedFile)
  const canInteract = !isUploading

  const handleInputChange = (event) => {
    const file = event.target.files?.[0]
    if (file) onFileSelect(file)
    event.target.value = ''
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragActive(false)
    if (!canInteract) return
    const file = event.dataTransfer.files?.[0]
    if (file) onFileSelect(file)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    if (canInteract) setDragActive(true)
  }

  const handleDragLeave = () => setDragActive(false)

  const displayError = validationError || uploadError
  const uploadEnabled =
    hasFile && uploadStatus === UPLOAD_STATUS.SELECTED && !isUploading

  return (
    <section className={styles.uploadSection} aria-labelledby="menu-upload-heading">
      <h2 id="menu-upload-heading" className={styles.sectionTitle}>
        Upload your menu
      </h2>
      <p className={styles.sectionHint}>
        PDF, JPG, PNG, or WEBP — maximum 10 MB
      </p>

      <div
        className={`${styles.dropzone} ${dragActive ? styles.dropzoneActive : ''} ${hasFile ? styles.dropzoneHasFile : ''} ${!canInteract ? styles.dropzoneDisabled : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => canInteract && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (!canInteract) return
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            inputRef.current?.click()
          }
        }}
        role="button"
        tabIndex={canInteract ? 0 : -1}
        aria-disabled={!canInteract}
        aria-label="Drag and drop menu file or click to browse"
      >
        <input
          ref={inputRef}
          type="file"
          accept={MENU_ACCEPT_ATTR}
          className={styles.fileInput}
          onChange={handleInputChange}
          disabled={!canInteract}
          aria-hidden="true"
        />
        <span className={styles.dropzoneIcon} aria-hidden="true">
          ↑
        </span>
        <p className={styles.dropzonePrimary}>
          {uploadStatus === UPLOAD_STATUS.EMPTY
            ? 'Drag & drop your menu here'
            : 'Replace file — drag & drop or browse'}
        </p>
        <p className={styles.dropzoneSecondary}>or click to browse</p>
      </div>

      {hasFile && (
        <div className={styles.fileMeta} aria-live="polite">
          <span className={styles.fileName}>{selectedFile.name}</span>
          <span className={styles.fileSize}>
            {formatBytes(selectedFile.size)}
          </span>
        </div>
      )}

      {displayError && (
        <p className={styles.error} role="alert">
          {displayError}
        </p>
      )}

      {isFailed ? (
        <button
          type="button"
          className={styles.uploadButton}
          disabled={!hasFile}
          onClick={onRetry}
        >
          Retry upload
        </button>
      ) : (
        <button
          type="button"
          className={styles.uploadButton}
          disabled={!uploadEnabled}
          onClick={onUpload}
        >
          {isUploading ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              Uploading…
            </>
          ) : (
            'Upload menu'
          )}
        </button>
      )}
    </section>
  )
}
