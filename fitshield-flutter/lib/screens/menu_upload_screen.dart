import 'dart:io';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';

import '../api/mock_onboarding_api.dart';
import '../models/onboarding_models.dart';
import '../navigation/fade_scale_route.dart';
import '../theme/app_theme.dart';
import '../widgets/shimmer_placeholder.dart';
import 'processing_countdown_screen.dart';

const _maxBytes = 10 * 1024 * 1024;
const _allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'webp'];

class MenuUploadScreen extends StatefulWidget {
  const MenuUploadScreen({super.key});

  @override
  State<MenuUploadScreen> createState() => _MenuUploadScreenState();
}

class _MenuUploadScreenState extends State<MenuUploadScreen> {
  OnboardingContext? _context;
  bool _loadingContext = true;
  String? _loadError;

  PlatformFile? _selectedFile;
  String? _validationError;
  bool _uploading = false;

  @override
  void initState() {
    super.initState();
    _loadContext();
  }

  Future<void> _loadContext() async {
    try {
      final ctx = await MockOnboardingApi.fetchContext();
      if (!mounted) return;
      setState(() {
        _context = ctx;
        _loadingContext = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _loadError = 'Could not load onboarding details.';
        _loadingContext = false;
      });
    }
  }

  bool _isImage(String? ext) {
    if (ext == null) return false;
    return ['jpg', 'jpeg', 'png', 'webp'].contains(ext.toLowerCase());
  }

  String _formatBytes(int bytes) {
    if (bytes < 1024) return '$bytes B';
    if (bytes < 1024 * 1024) {
      return '${(bytes / 1024).toStringAsFixed(1)} KB';
    }
    return '${(bytes / (1024 * 1024)).toStringAsFixed(1)} MB';
  }

  void _validateFile(PlatformFile file) {
    final ext = file.extension?.toLowerCase();
    if (ext == null || !_allowedExtensions.contains(ext)) {
      setState(() {
        _validationError = 'Only PDF, JPG, PNG, and WEBP are allowed.';
        _selectedFile = null;
      });
      return;
    }
    if (file.size > _maxBytes) {
      setState(() {
        _validationError = 'File must be 10 MB or smaller.';
        _selectedFile = null;
      });
      return;
    }
    setState(() {
      _validationError = null;
      _selectedFile = file;
    });
  }

  Future<void> _pickFile() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: _allowedExtensions,
      withData: false,
    );
    if (!mounted) return;
    if (result == null || result.files.isEmpty) return;
    _validateFile(result.files.first);
  }

  Future<void> _upload() async {
    final file = _selectedFile;
    if (file == null) return;

    setState(() => _uploading = true);
    try {
      final uploadResult = await MockOnboardingApi.uploadMenu(
        fileName: file.name,
      );
      if (!mounted) return;

      await Navigator.of(context).push(
        FadeScalePageRoute(
          page: ProcessingCountdownScreen(
            processingEndsAt: uploadResult.processingEndsAt,
            restaurantName: _context?.restaurantName ?? 'Your restaurant',
          ),
        ),
      );
      if (!mounted) return;
      setState(() => _uploading = false);
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _uploading = false;
        _validationError = 'Upload failed. Please try again.';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_loadingContext) {
      return Scaffold(
        appBar: AppBar(title: const Text('FitShield')),
        body: const Padding(
          padding: EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ShimmerPlaceholder(height: 120),
              SizedBox(height: 16),
              ShimmerPlaceholder(height: 160),
              SizedBox(height: 16),
              ShimmerPlaceholder(height: 48),
            ],
          ),
        ),
      );
    }

    if (_loadError != null) {
      return Scaffold(
        body: Center(child: Text(_loadError!, style: const TextStyle(color: AppColors.danger))),
      );
    }

    final ctx = _context!;
    final canUpload = _selectedFile != null && !_uploading;

    return Scaffold(
      appBar: AppBar(
        title: const Text('FitShield'),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.of(context).pushNamed('/owner-menu');
            },
            child: const Text('Step 3'),
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _WelcomeCard(context: ctx),
            const SizedBox(height: 20),
            const Text(
              'Upload your menu',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 4),
            const Text(
              'PDF, JPG, PNG, or WEBP — max 10 MB',
              style: TextStyle(color: AppColors.muted, fontSize: 14),
            ),
            const SizedBox(height: 12),
            InkWell(
              onTap: _uploading ? null : _pickFile,
              borderRadius: BorderRadius.circular(12),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: _selectedFile != null
                        ? AppColors.accent
                        : AppColors.border,
                    width: 2,
                  ),
                ),
                child: Column(
                  children: [
                    Icon(
                      Icons.upload_file,
                      size: 40,
                      color: AppColors.accent.withValues(alpha: 0.9),
                    ),
                    const SizedBox(height: 8),
                    const Text(
                      'Tap to pick a file',
                      style: TextStyle(fontWeight: FontWeight.w500),
                    ),
                  ],
                ),
              ),
            ),
            if (_selectedFile != null) ...[
              const SizedBox(height: 12),
              _FilePreview(
                file: _selectedFile!,
                formatBytes: _formatBytes,
                isImage: _isImage,
              ),
            ],
            if (_validationError != null) ...[
              const SizedBox(height: 8),
              Text(
                _validationError!,
                style: const TextStyle(color: AppColors.danger, fontSize: 14),
              ),
            ],
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: canUpload ? _upload : null,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.accent,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(10),
                ),
              ),
              child: _uploading
                  ? const SizedBox(
                      height: 22,
                      width: 22,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: Colors.white,
                      ),
                    )
                  : const Text(
                      'Upload menu',
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}

class _WelcomeCard extends StatelessWidget {
  const _WelcomeCard({required this.context});

  final OnboardingContext context;

  @override
  Widget build(BuildContext context) {
    final sub = this.context.subscription;
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: const BorderSide(color: AppColors.border),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'WELCOME TO FITSHIELD',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                letterSpacing: 1,
                color: AppColors.accent,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              this.context.restaurantName,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 4),
            Text(
              'Hi ${this.context.ownerName}, your subscription is active.',
              style: const TextStyle(color: AppColors.muted),
            ),
            const Divider(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  sub.planName,
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFDCFCE7),
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: const Text(
                    'Confirmed',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: AppColors.success,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              '${sub.priceFormatted} · ${sub.billingCycle}',
              style: const TextStyle(color: AppColors.muted, fontSize: 14),
            ),
          ],
        ),
      ),
    );
  }
}

class _FilePreview extends StatelessWidget {
  const _FilePreview({
    required this.file,
    required this.formatBytes,
    required this.isImage,
  });

  final PlatformFile file;
  final String Function(int) formatBytes;
  final bool Function(String?) isImage;

  @override
  Widget build(BuildContext context) {
    final path = file.path;
    final showThumb = path != null && isImage(file.extension);

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFF1F5F9),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          if (showThumb)
            ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: Image.file(
                File(path),
                width: 56,
                height: 56,
                fit: BoxFit.cover,
              ),
            )
          else
            const Icon(Icons.picture_as_pdf, size: 48, color: AppColors.muted),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  file.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontWeight: FontWeight.w500),
                ),
                Text(
                  formatBytes(file.size),
                  style: const TextStyle(
                    color: AppColors.muted,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
