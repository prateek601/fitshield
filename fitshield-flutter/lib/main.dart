import 'package:flutter/material.dart';

import 'screens/menu_upload_screen.dart';
import 'screens/owner_menu_screen.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const FitShieldApp());
}

class FitShieldApp extends StatelessWidget {
  const FitShieldApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FitShield Bridge',
      theme: buildAppTheme(),
      initialRoute: '/',
      routes: {
        '/': (context) => const MenuUploadScreen(),
        '/owner-menu': (context) => const OwnerMenuScreen(),
      },
    );
  }
}
