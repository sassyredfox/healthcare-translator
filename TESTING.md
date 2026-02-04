# Testing & Usage Guide

Complete guide for testing and using the Healthcare Translation Platform.

## Quick Start Testing

### 1. Basic Setup Test

After running `npm run dev`, you should see:
- ✅ Application loads at `http://localhost:5173`
- ✅ No console errors
- ✅ UI renders with header, controls, and chat area
- ✅ Default role is "Doctor"
- ✅ Languages show "English" for Doctor, "Spanish" for Patient

### 2. Role Switching Test

**Steps:**
1. Click the "Doctor" button (should be active/highlighted)
2. Click the "Patient" button
3. Verify the button becomes active
4. Switch back to Doctor

**Expected Results:**
- Only one role button is active at a time
- Visual feedback shows active state (blue for doctor, purple for patient)
- Input placeholder updates to match role

### 3. Language Selection Test

**Steps:**
1. Click the Doctor Language dropdown
2. Select different languages (French, German, Chinese, etc.)
3. Click the Patient Language dropdown
4. Select different languages

**Expected Results:**
- Dropdown shows all 10 languages
- Selection updates immediately
- Both dropdowns work independently

## Core Feature Testing

### Text Translation Test

**Test Case 1: Doctor to Patient (English → Spanish)**

1. Set Doctor language to English
2. Set Patient language to Spanish
3. Ensure role is set to "Doctor"
4. Type: "Hello, how are you feeling today?"
5. Press Enter or click Send button

**Expected:**
- Message appears in chat
- Shows "DOCTOR" label in blue
- Original text: "Hello, how are you feeling today?"
- Translation shows Spanish equivalent
- Timestamp displays current time
- Message persists after refresh

**Test Case 2: Patient to Doctor (Spanish → English)**

1. Switch role to "Patient"
2. Type: "Tengo dolor de cabeza"
3. Send message

**Expected:**
- Message appears with "PATIENT" label in purple
- Original: "Tengo dolor de cabeza"
- Translation: English equivalent (headache related)
- Both messages visible in chat history

**Test Case 3: Multiple Language Pairs**

Test these combinations:
- English ↔ French
- German ↔ Chinese
- Arabic ↔ Hindi
- Portuguese ↔ Russian

### Audio Recording Test

**Test Case 1: Basic Recording**

1. Click the microphone button
2. Browser should request microphone permission
3. Allow microphone access
4. While recording, button shows red square icon
5. Speak: "This is a test recording"
6. Click the stop button (square icon)

**Expected:**
- Recording indicator shows during recording
- After stopping, audio message appears in chat
- Shows audio player with controls
- Can play back the recording
- Message labeled as "[Audio Recording]"
- Timestamp recorded

**Test Case 2: Multiple Recordings**

1. Record as Doctor
2. Switch to Patient role
3. Record as Patient
4. Verify both recordings appear
5. Both should be playable

**Test Case 3: Recording Without Permission**

1. Deny microphone permission
2. Try to record
3. Should show error alert

### Search Functionality Test

**Test Case 1: Basic Search**

**Setup:**
1. Create several messages with different content:
   - "The patient has chest pain"
   - "Symptoms include fever and cough"
   - "Prescribed medication for pain relief"

2. Click search icon (magnifying glass)
3. Search bar appears
4. Type: "pain"

**Expected:**
- Messages containing "pain" are highlighted
- Non-matching messages may be filtered (depending on implementation)
- Search is case-insensitive
- Matches in both original and translated text

**Test Case 2: Clear Search**

1. Enter search term
2. Click the X button in search bar
3. Search clears
4. All messages visible again

**Test Case 3: No Results**

1. Search for: "xyz123notfound"
2. Should show no results or empty state

### Conversation Summary Test

**Test Case 1: Generate Summary**

**Setup:**
1. Create a realistic conversation:

Doctor: "Hello, what brings you in today?"
Patient: "I have chest pain and shortness of breath"
Doctor: "How long have you had these symptoms?"
Patient: "For about 3 days"
Doctor: "I'm prescribing nitroglycerin. Come back in one week."

2. Click the summary icon (document icon)

**Expected:**
- Summary panel appears
- Shows loading indicator initially
- After 2-5 seconds, displays summary
- Summary includes:
  - Chief complaint (chest pain, shortness of breath)
  - Duration (3 days)
  - Treatment (nitroglycerin)
  - Follow-up (one week)

**Test Case 2: Close Summary**

1. Generate summary
2. Click X button on summary panel
3. Panel closes
4. Can regenerate if needed

### Persistence Test

**Test Case 1: Page Refresh**

1. Create several messages
2. Refresh the page (F5 or Ctrl+R)
3. All messages should still be visible
4. Timestamps preserved
5. Audio recordings still playable

**Test Case 2: Clear Conversation**

1. Create messages
2. Click "Clear Conversation" button
3. Confirm in dialog
4. All messages deleted
5. Refresh page - messages stay deleted

## Integration Testing

### Full Workflow Test

Simulate a real doctor-patient interaction:

**Scenario: Patient with Flu Symptoms**

1. **Initial Greeting**
   - Doctor (EN): "Good morning, how can I help you today?"
   - Patient (ES): "Buenos días, no me siento bien"

2. **Symptom Discussion**
   - Doctor (EN): "What symptoms are you experiencing?"
   - Patient (ES): "Tengo fiebre, tos y dolor de cabeza"

3. **History Taking** (using audio)
   - Doctor: Record question about symptom duration
   - Patient: Record answer about 2 days

4. **Diagnosis & Treatment**
   - Doctor (EN): "You likely have the flu. I'm prescribing rest, fluids, and acetaminophen."
   - Patient (ES): "¿Necesito antibióticos?"
   - Doctor (EN): "No, antibiotics don't work for viral infections."

5. **Search Test**
   - Search for "flu" - finds relevant messages
   - Search for "antibiotics" - finds discussion

6. **Generate Summary**
   - Click summary button
   - Verify it captures:
     - Symptoms: fever, cough, headache
     - Duration: 2 days
     - Diagnosis: Flu (viral infection)
     - Treatment: Rest, fluids, acetaminophen
     - Note: Antibiotics not needed

## Performance Testing

### Load Testing

1. **Many Messages Test**
   - Create 50+ messages
   - Scroll should remain smooth
   - Search should still be fast
   - Page doesn't lag

2. **Large Audio Files**
   - Record long messages (30+ seconds)
   - Should handle without issues
   - Playback works correctly

### Browser Compatibility

Test in each browser:

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Text Translation | ✓ | ✓ | ✓ | ✓ |
| Audio Recording | ✓ | ✓ | ✓ | ✓ |
| Search | ✓ | ✓ | ✓ | ✓ |
| Summary | ✓ | ✓ | ✓ | ✓ |
| Persistence | ✓ | ✓ | ✓ | ✓ |

### Responsive Design Testing

Test on different screen sizes:

**Desktop (1920x1080)**
- All features visible
- Two-column layout for languages
- Messages display well

**Tablet (768x1024)**
- Layout adjusts
- Single column for language selectors
- Messages remain readable

**Mobile (375x667)**
- Single column layout
- Touch-friendly buttons
- Audio controls accessible

## Edge Cases & Error Handling

### Empty State Tests

1. **No Messages**
   - Shows empty state with icon
   - Helpful message displayed

2. **Empty Input**
   - Send button disabled
   - Can't send empty message

3. **No Search Results**
   - Appropriate message shown

### Error Scenarios

1. **API Failure**
   - Disconnect internet
   - Try to translate
   - Should show error or fallback

2. **Microphone Denied**
   - Deny permission
   - Shows alert
   - Graceful handling

3. **Storage Full**
   - Fill localStorage to limit
   - Should handle gracefully

## Accessibility Testing

### Keyboard Navigation

- Tab through all interactive elements
- Enter key sends messages
- Escape closes search/summary
- Focus indicators visible

### Screen Reader

- Proper ARIA labels
- Messages announced correctly
- Role changes announced

### Color Contrast

- All text meets WCAG AA standards
- Focus states clearly visible
- Error messages distinguishable

## User Acceptance Testing Checklist

- [ ] Can switch between doctor/patient roles
- [ ] Can change languages for both parties
- [ ] Can send text messages
- [ ] Messages are translated accurately
- [ ] Can record audio messages
- [ ] Audio playback works
- [ ] Can search conversation history
- [ ] Search highlights matches
- [ ] Can generate AI summary
- [ ] Summary captures key medical info
- [ ] Conversation persists after refresh
- [ ] Can clear conversation
- [ ] UI is responsive on mobile
- [ ] Works in multiple browsers
- [ ] No console errors
- [ ] Smooth animations
- [ ] Clear visual feedback

## Common Issues & Solutions

### Issue: Microphone not working
**Solution:** 
- Check browser permissions
- Ensure HTTPS (required for microphone API)
- Try different browser

### Issue: Translation slow
**Solution:**
- Check internet connection
- API might be rate-limited
- Try refreshing page

### Issue: Messages not persisting
**Solution:**
- Check localStorage isn't disabled
- Private/incognito mode may clear storage
- Check browser storage settings

### Issue: Search not finding messages
**Solution:**
- Check spelling
- Search is case-insensitive but exact match
- Clear search and try again

## Automated Testing Script

```javascript
// Simple test runner
async function runTests() {
  console.log('Starting automated tests...');
  
  // Test 1: Role switching
  console.assert(
    document.querySelector('.role-btn.active.doctor'),
    'Doctor role should be active by default'
  );
  
  // Test 2: Language selectors exist
  console.assert(
    document.querySelectorAll('select').length === 2,
    'Should have 2 language selectors'
  );
  
  // Test 3: Input field exists
  console.assert(
    document.querySelector('.message-input'),
    'Message input should exist'
  );
  
  // Test 4: Send button exists
  console.assert(
    document.querySelector('.send-btn'),
    'Send button should exist'
  );
  
  console.log('All basic tests passed!');
}

// Run in browser console
runTests();
```

## Performance Benchmarks

**Expected Performance:**
- Initial load: < 2 seconds
- Message send: < 1 second
- Translation: 2-5 seconds (API dependent)
- Search: < 100ms
- Summary generation: 3-10 seconds (API dependent)
- Audio recording: Real-time, no lag

## Conclusion

This testing guide ensures all features work correctly. Run through these tests:
1. After initial development
2. Before each deployment
3. After major changes
4. On new browsers/devices

Report any issues found during testing and document resolutions.
