import 'dart:io';

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:portfolioapp/core/di/injection_container.dart';
import 'package:portfolioapp/data/models/about_user_model.dart';
import 'package:portfolioapp/domain/repository/user_repository.dart';
import 'package:portfolioapp/presentation/pages/change_email.dart';
import 'package:portfolioapp/presentation/pages/homepage.dart';
import 'package:portfolioapp/presentation/widget/widgets.dart';
import 'package:portfolioapp/presentation/widget/profile_widgets.dart';

class ProfilePage extends StatefulWidget {
  const ProfilePage({super.key, required this.showScaffold});

  final bool showScaffold;

  @override
  State<ProfilePage> createState() => ProfilePageState();
}

class ProfilePageState extends State<ProfilePage> {
  final _formKey = GlobalKey<FormState>();
  final _picker = ImagePicker();

  String memberSince = DateTime.now().toUtc().toIso8601String().split('T')[0];

  // Controllers
  TextEditingController _name = TextEditingController();
  TextEditingController _email = TextEditingController();
  TextEditingController _phone = TextEditingController();
  TextEditingController _address = TextEditingController();
  TextEditingController _boid = TextEditingController();

  // Profile image
  File? _image;
  String _imagePath = '';

  // Membership date
  String date = '';

  bool _editing = false;

  @override
  void initState() {
    super.initState();
    _loadProfile();
    _image = null;
  }

  // --------------------------------------------------
  // APP BAR
  // --------------------------------------------------

  PreferredSizeWidget profilepageAppbar() {
    return AppBar(
      leading: (widget.showScaffold == true)
          ? IconButton(
              onPressed: () {
                Navigator.pushReplacement(
                  context,
                  MaterialPageRoute(builder: (_) => Homepage()),
                );
              },
              icon: const Icon(Icons.arrow_back_rounded),
            )
          : null,
      title: const Text(
        'Profile',
        style: TextStyle(fontWeight: FontWeight.w700),
      ),
      centerTitle: true,
      actions: [
        if (!_editing)
          IconButton(
            tooltip: 'Edit',
            icon: const Icon(Icons.edit_outlined),
            onPressed: () {
              setState(() => _editing = true);
            },
          )
        else
          TextButton(onPressed: _cancel, child: const Text('Cancel')),
      ],
    );
  }

  // --------------------------------------------------
  // LOAD USER PROFILE
  // --------------------------------------------------

  Future<void> _loadProfile() async {
    final userRepository = s1<UserRepository>();
    final AboutUserModel user = await userRepository.aboutuser();
    // Display values
    setState(() {
      _email.text = user.email;
      _imagePath = user.photoUrl;

      _address.text = user.address;
      _boid.text = user.boid;
      memberSince = user.memberSince;
      _name.text = user.name;
      _phone.text = user.phone;
      date = user.memberSince;
    });
  }

  // --------------------------------------------------
  // PICK PROFILE IMAGE
  // --------------------------------------------------

  Future<void> _pickPhoto() async {
    final choice = await showPhotoSourceSheet(
      context,
      hasPhoto: _image != null,
    );

    if (choice == null) return;

    if (choice == 'remove') {
      setState(() {
        _image = null;
      });
      return;
    }

    try {
      final picked = await _picker.pickImage(
        source: choice == 'camera' ? ImageSource.camera : ImageSource.gallery,
        maxWidth: 800,
        imageQuality: 80,
      );

      if (picked != null && mounted) {
        setState(() {
          _image = File(picked.path);
          //   _imagePath = picked.path;
        });
      }
    } catch (e) {
      debugPrint('Image picker error: $e');

      _snack('Could not open the image picker.', error: true);
    }
  }

  // --------------------------------------------------
  // CANCEL EDITING
  // --------------------------------------------------

  void _cancel() {
    FocusScope.of(context).unfocus();

    // Restore original values from the last fetched profile.
    _loadProfile().then((_) {
      if (!mounted) return;

      setState(() {
        _editing = false;
      });
    });
  }

  // --------------------------------------------------
  // SAVE PROFILE
  // --------------------------------------------------

  Future<void> _saveProfile() async {
    if (!(_formKey.currentState?.validate() ?? false)) {
      return;
    }

    FocusScope.of(context).unfocus();

    // Your existing repository method requires a File.
    // if (_image == null) {
    //   _snack('Please select a profile image.', error: true);
    //   return;
    // }

    try {
      final userRepository = s1<UserRepository>();

      final bool response = await userRepository.postUserData(
        _phone.text.trim(),
        _address.text.trim(),
        _boid.text.trim(),
        date,
        _image,
      );

      if (!mounted) return;

      if (response) {
        setState(() {
          _editing = false;
        });

        await _loadProfile();

        _snack('Profile updated successfully.');
      } else {
        _snack('Could not update profile.', error: true);
      }
    } catch (e) {
      debugPrint('Profile saving error: $e');

      if (!mounted) return;

      _snack('Something went wrong while saving.', error: true);
    }
  }

  // --------------------------------------------------
  // SNACKBAR
  // --------------------------------------------------

  void _snack(String msg, {bool error = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg),
        backgroundColor: error ? AppColors.loss : AppColors.profit,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  // --------------------------------------------------
  // BUILD
  // --------------------------------------------------

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final pad = pagePadding(MediaQuery.of(context).size.width);
    final Widget profileBody = RefreshIndicator(
      color: AppColors.brandStart,
      onRefresh: _loadProfile,
      child: Form(
        key: _formKey,
        child: ListView(
          physics: const AlwaysScrollableScrollPhysics(),
          keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
          padding: EdgeInsets.fromLTRB(pad, 12, pad, 32),
          children: [
            Center(
              child: ProfileAvatar(
                name: _name.text,
                imageFile: _image,
                showEditBadge: _editing,
                imagePath: _imagePath,
                onEditTap: _pickPhoto,
              ),
            ),
            const SizedBox(height: 16),
            // Name
            Text(
              _name.text,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800),
            ),

            const SizedBox(height: 2),

            // Email
            Text(
              _email.text,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 14,
                color: cs.onSurface.withAlpha(150),
              ),
            ),

            const SizedBox(height: 24),

            // PERSONAL INFORMATION
            ProfileSectionCard(
              title: 'Personal information',
              children: [
                ProfileField(
                  controller: _name,
                  label: 'Your Name',
                  icon: Icons.person_outline_rounded,
                  editing: _editing,
                  validator: (v) {
                    if (v == null || v.trim().length < 2) {
                      return 'Enter your name';
                    }
                    return null;
                  },
                ),

                ProfileField(
                  controller: _email,
                  label: 'Your Email',
                  icon: Icons.mail_outline_rounded,
                  editing: false,
                  keyboardType: TextInputType.emailAddress,
                  validator: (v) {
                    final s = v?.trim() ?? '';

                    if (s.isEmpty) return null;

                    return RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(s)
                        ? null
                        : 'Enter a valid email';
                  },
                ),

                InkWell(
                  onTap: () {
                    Navigator.pushReplacement(
                      context,
                      MaterialPageRoute(builder: (_) => ChangeEmail()),
                    );
                  },
                  child: const Text('Change email?'),
                ),

                ProfileField(
                  controller: _phone,
                  label: 'Your Phone',
                  icon: Icons.phone_outlined,
                  editing: _editing,
                  keyboardType: TextInputType.phone,
                  validator: (v) {
                    final s = v?.trim() ?? '';

                    if (s.isEmpty) return null;

                    return RegExp(r'^[0-9+\-\s]{7,15}$').hasMatch(s)
                        ? null
                        : 'Enter a valid phone number';
                  },
                ),

                ProfileField(
                  controller: _address,
                  label: 'Your Address',
                  icon: Icons.location_on_outlined,
                  editing: _editing,
                  maxLines: 2,
                ),
              ],
            ),

            const SizedBox(height: 16),

            // INVESTMENT DETAILS
            ProfileSectionCard(
              title: 'Investment details',
              children: [
                ProfileField(
                  controller: _boid,
                  label: 'Your Boid',
                  icon: Icons.account_balance_outlined,
                  editing: _editing,
                  keyboardType: TextInputType.number,
                  helperText: '16 digits',
                  validator: (v) {
                    final s = v?.trim() ?? '';

                    if (s.isEmpty) return null;

                    return RegExp(r'^\d{16}$').hasMatch(s)
                        ? null
                        : 'BOID must be 16 digits';
                  },
                ),

                DatePicker(
                  editing: _editing,
                  memberSince: memberSince.split('T')[0],
                  ontap: () async {
                    final datetime = await showDatePicker(
                      context: context,
                      initialDate: DateTime.now(),
                      firstDate: DateTime.now().subtract(
                        const Duration(days: 365),
                      ),
                      lastDate: DateTime.now().add(const Duration(days: 365)),
                    );

                    if (datetime == null || !mounted) return;

                    setState(() {
                      date = datetime.toUtc().toIso8601String();
                      //userDate = date.split('T')[0];
                    });
                  },
                ),
              ],
            ),

            // SAVE BUTTON
            if (_editing) ...[
              const SizedBox(height: 24),

              SizedBox(
                height: 52,
                child: FilledButton(
                  style: FilledButton.styleFrom(
                    backgroundColor: AppColors.brandStart,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                  ),
                  onPressed: _saveProfile,
                  child: const Text(
                    'Save changes',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );

    if (widget.showScaffold) {
      return Scaffold(
        appBar: profilepageAppbar(),
        body: SafeArea(child: profileBody),
      );
    }

    return SafeArea(child: profileBody);
  }
}
