/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1efa0986c4276f9724da0ec52578158c",
"__all_8d_8mts.html#a2e2b5c8e17eb600548cf6db0f9455dda",
"__all_8d_8mts.html#a3ffee1dd7072c0b9b22594368e823d63",
"__all_8d_8mts.html#a5214c9418dededae9acc5e8d058d54c4",
"__all_8d_8mts.html#a6782c23a5e909e2f79ec51a2e1a5d607",
"__all_8d_8mts.html#a7ac954f7be84ab181f022d5cfb16ed6e",
"__all_8d_8mts.html#a8d195406c4656f89ebd8c2e4071edb0b",
"__all_8d_8mts.html#a9e45152de3524985a30b45e0f5a97b58",
"__all_8d_8mts.html#ab08c9538b1f8cb5d600c9c6b85373e27adc18d83abfd9f87d396e8fd6b6ac0fe1",
"__all_8d_8mts.html#ac694a621502a13693ebb5e19dfbc7364",
"__all_8d_8mts.html#ad9a1dfccc58f5be9434d2e91e68f853e",
"__all_8d_8mts.html#aeb9d5c12436c065ddb8c4916264a2ee7",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca3039f35ab58a07083e8666ef370a7a16",
"classAABBTreePolyline2.html#acc8bb7b23d003c53ea1eee1e3aacb723",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a88eb6b4122dc5adc89a7fb4801f54855",
"classAlphaShapeNei.html#a731057ea2d2562403391810dd0c82d76",
"classBSplineCurve.html#ac7e3520d569543ef36d713dfe0630679",
"classBitSet.html#a6db2237e4418ebfff935cf0f7518e736",
"classBox1i64.html#a565a33cc16ff6cc6c780fa7ee6ee6888",
"classBox3i.html#a98fbd8cd5a7bc46021f84e4a83e66a55",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#a87e0890b75df9bc71449e1a3cdfef8d1",
"classCNCMachineSettings.html",
"classChangePointCloudPointsAction.html#aa35e6bc24649e4c2eedde6b0639d6e13",
"classCircleObject.html#af1f51d69c2f8849426bf639e0813ad2c",
"classConeObject.html#a808664c7f5cbac14982e3180245cb47f",
"classCutMeshParameters.html#a11bf6ef3237b7e26272b6344092af595",
"classDecimateSettings.html#a6decdf0d7367792dc444353119dbfdf3",
"classDistanceMap.html#ad07733e8a3f01e5cc3af73df7874b576",
"classDracoSaveOptions.html#a96192f28aec927f3b2dff81f17407eb8",
"classEdgePathsAStarBuilder.html#aa30453e86fdf3479b9d77895058f80cb",
"classEdges.html#aaa04902a9239e809edc613c3b1c2a507",
"classFaceColors.html#aac7d0e7893b699b601f32d44af9e54e8",
"classFanRecordWithCenter.html#a87c2f54c48745e92deb8a3752fdc1c82",
"classFeatures_1_1MeasureResult__Angle.html#ac1848449d51ea5855309ce8f46946f2f",
"classFillHoleItemEdge.html#a7234db9b970d09e6c08c7da5e0591097",
"classFixUndercuts_1_1FindParams.html#aa9259f6d71aeca6d0c6134407f97bfe8",
"classGraph.html#abb72b8087ff00edb72da493fd0cde209",
"classHeap__double__MR__GraphEdgeId__std__greater__double.html",
"classId__MR__ICPElemtTag.html#ae2a592c7b011aac89029a4dbd9654eeb",
"classLaplacian.html#a2368471c74ef722de72e0dc24bbdb3b8",
"classLineObject.html#af7cb6a3eccb946338273880c70c53c95",
"classMarchingCubesByParts.html#ab30235b312a3d6d4c2acbb1b703f3bd7",
"classMatrix4__unsigned__char.html#ac2aeb17f4a4adfe5e84191f3f7f08526",
"classMeasurementObject.html#abbba71447811e51ac58537ddc1039cf9",
"classMeshBuilder_1_1BuildSettings.html#ab5eed56fbb8b5c718905f1e5e2658bde",
"classMeshFromVoxelsPostProcessingParams.html#ae477ef47c1a1d583f63a833ccbcc3b6c",
"classMeshOrPoints.html#adbb9019ad3dd753db68d4b781a23cd7a",
"classMeshToDistanceMapParams.html#acedcdf6eaec608ee3adc4beaed64c955",
"classMeshVoxelsConverter.html#a4386b37e813551b223ed25d2595f62a6",
"classNesting_1_1BoxNestingParams.html#ae4800422a5c09ce8f1c384dd2b1722a9",
"classNoDefInit__MR__GraphEdgeId.html#a83abb6db78d12e25f8196918a3e37c86",
"classNodeBitSet.html#aa82817b10a7f586e31ddbf64247d6ebd",
"classObjMap.html#abf300dbfdb52afcdcf405f1bf17bce90",
"classObjectDistanceMap.html#a8dd78bdb34e36b32e9a8bc7db36ea606",
"classObjectLabel.html#a212d127cf4e52af661f083a2bb94cfaa",
"classObjectLinesHolder.html#a04e97da95bfbfc8665583f1a2ee1896b",
"classObjectMesh.html#aa2c85f5d431a4f6c5b1880f779322383",
"classObjectMeshHolder.html#adabf16682c2e1c3ac55c529c58001256",
"classObjectPointsHolder.html#a818edd93a31b418c7f4579297ddea99f",
"classObjectVoxels.html#ab2a3a951464aece6480536ae36652bd0",
"classParabolaf.html#a8f4fa1cca342148cec4cd3f420cc38df",
"classPlanarTriangulation_1_1TriangulationParameters.html#a857cbdfe254d4552604e1a8f2309db41",
"classPointCloud.html#a695d0aef72bfd4f87e1f393c4fbf3a00",
"classPointObject.html#a7a695a27d69e10bdc697408d71377440",
"classPointsSave_1_1CtmSavePointsOptions.html#a175bf1d0bd0003413d753ee5a2d6856b",
"classPolylineProjectionWithOffsetResult3.html",
"classPositionedText.html#af37d20d72efae8106ca1c4896e34ff95",
"classRadiusMeasurementObject.html#a8b141d0d0f5ea9c58924a79122f37fdf",
"classRegionId.html#aed273c6452ef89fcfa64e8fb58cd4393",
"classSceneRootObject.html#af28318545ffbc1bc8d28699bb37b37de",
"classSharpenMarchingCubesMeshSettings.html#a5daac9d3cfb402ab1ffc45ff28186ce9",
"classSphere2f.html",
"classSurfaceDistanceBuilder.html",
"classSymMatrix4__unsigned__char.html#a1f8ea5ad5a3a7db596fd2d086f58ff7d",
"classTextureBitSet.html#ab97f0c3f9641d427ed5d00fdec23997e",
"classTriCornerUVCoords.html#add9930e41294dfe2e4127394a30d19ff",
"classTriangulationParameters.html#a71473e0286bcd03d22752972651c5b0c",
"classUndirectedEdge2RegionMap.html#a20536c0a145f238a739cbbcd69c55abf",
"classUndirectedEdgeMap.html#ad00180d1569431f44d906683d9ca3df5",
"classVdbVolume.html#ac4a2668583af38e977e928fbfbf27c18",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f__MR__NodeId.html#a3c6616b299141b2aa31c067f9d783102",
"classVector__MR__AlphaShapeNei.html#ac104d88e3a80b091ca30467ee5a888ba",
"classVector__MR__EdgeId__MR__FaceId.html#a32b7feef6afab1635530b3b4a5410963",
"classVector__MR__GraphEdgeId__MR__GraphEdgeId.html#a81835492dd32103b4eda193efa6daeed",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#aae148cc3d9c1250d8b858830d5db4f50",
"classVector__MR__ModelPointsData__MR__ObjId.html#a6bc9d6e613a0c43445d4ee27cd1a4fd8",
"classVector__MR__ObjId__MR__VoxelId.html#abbea0c971ff277bfbb95eba23767d710",
"classVector__MR__QuadraticForm3f__MR__VertId.html#a1dcee9f525ff410ac8e8459f18c72409",
"classVector__MR__Vector2d.html#a4998c3db7a3d83136f7a87606f31f893",
"classVector__MR__Vector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#a679834f739ab927115785c5bdae07424",
"classVector__MR__VertId.html#ad85f3f77bab42d80bdb27e62380f5909",
"classVector__MR__WatershedGraph__BasinInfo__MR__GraphVertId.html#ae7b832670f0c7454f82831d8fe040e0e",
"classVector__int.html#a19137fb050db13ae0e9af407ac6e33ad",
"classVector__int__MR__UndirectedEdgeId.html#a414cd8a4b3fbe286e37d21a759eb72c8",
"classVector__std__filesystem__path__MR__TextureId.html#a6970258596546811c5a0c77760dd80f6",
"classVector__unsigned__short__MR__VoxelId.html#ab7a65bacdbf7372442edb9f54ae8a530",
"classVertCoords.html#a7ee2e6f80dfc8ddaab5dd453bc07c1af",
"classViewportMask.html",
"classVisualObject.html#aea6c3f6f8e8061878ff61a49fa1eb388",
"classVoxelTraits__std__function__unsigned__char__func__from__const__MR__Vector3i__ref.html",
"classWeightedShell_1_1ParametersMetric.html",
"classexpected__MR__FittedSmoothSurface__std__string.html#a7d47b3a2c26b4611e5210d28d3fa660f",
"classexpected__MR__SimpleVolume__std__string.html#a6d2c9d5fcea4010b3c6fbe9470990e14",
"classexpected__std__pair__std__vector__MR__VertBitSet__int__std__string.html#aa6fb31edf1e2ba07ac07f36fa0788f21",
"classphmap_1_1phmap__flat__hash__map__MR__EdgeId__MR__EdgeId__phmap__Hash__MR__EdgeId__phmap__Eqc9f4efd2cb6d8100fdcd5ad4d71a7f85.html#a28dc3b07ef7494c41b05661757f77ebe",
"classphmap_1_1phmap__flat__hash__map__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDi8209c443cc432da3a966031229a761cb.html#ab8046f328950d3fc1faf30cdd3206261",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__EdgeId__phmap__Hash__MR__Undirecb07aa701e827768993e5cf9db3255e50.html#a1c13cba7a185a85d5205b07d99c7fbb8",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__VertPathInfo__phmap__Hash__MR__VertId__phm4ab454b36134eb2f4ca486436e67bafe.html#aefa155dee9cfd51efb4fff21c97bc9d1",
"classphmap_1_1phmap__flat__hash__map__std__filesystem__path__std__string__phmap__Hash__std__file7fdcc8246726adcea056d07728750a15.html#a3fa7b78b965dc32b4fb5d27e5560c690",
"classstd__function__MR__FunctionVolume__from__const__MR__Mesh__ref__const__MR__WeightedShell__DistanceVolumeCreationParams__ref.html#a6eb4787f9145ff9e3e5efecc9b344d8b",
"classstd__function__double__from__MR__VertId__MR__VertId__MR__VertId.html",
"classstd__function__void__from__MR__ObjId__MR__MeshOrPoints__ProjectionResult.html#a69b3b28669b8558cd69d7031ca801458",
"classstd__optional__MR__HoleFillPlan.html#aefc50944ab8fc9a25663573eb4a67111",
"classstd__optional__MR__VertCoords2.html#aba7c02e7ebb81bec9fe748c6c6a69f0c",
"classstd__pair__const__MR__EdgeId__MR__EdgeId.html#ab138839c3cb3a69efd0c8c35635e4b06",
"classstd__shared__ptr__MR__AddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizeProper668f39795a2d30725df52f1da960e10b.html#a41daf7e6b995fed19d267b54a34a8def",
"classstd__shared__ptr__MR__ChangeMeshCreasesAction.html#ad5ecf3a32582f568ce48a5577019d249",
"classstd__shared__ptr__MR__ChangePointCloudAction.html#a40421c260a3c44deda320f6fda5b2dd3",
"classstd__shared__ptr__MR__ComputePointsToDistanceVolume.html",
"classstd__shared__ptr__MR__Matrix__float.html#abce7397a68f6f9ec75d73ac3c9d0b73d",
"classstd__shared__ptr__MR__ObjectVoxels.html#a3073e0abd2871386d38e61ddb0570ac9",
"classstd__shared__ptr__MR__SphereObject.html#ac6ef41c694a74d45ee536d12999a51e7",
"classstd__variant__MR__FaceMap__phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR_b48ad3e3ea373164e028ef048542c23a.html#ab7da7a5a1b13d7a4c9d74cae219945da",
"classstd__vector__MR__AABBTreeNode__MR__ObjTreeTraits__MR__Allocator__MR__AABBTreeNode__MR__ObjTreeTraits.html#ab148222056b08093c2a8567597ddadbb",
"classstd__vector__MR__BoxedLeaf__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__Alloc6c922bd2022e30bd7c52c7192743584d.html#abf305a6faac79498195715ba1502eabd",
"classstd__vector__MR__EdgeId__MR__Allocator__MR__EdgeId.html#aa8a2b0ab1b37894dc9ff2e0f67808b11",
"classstd__vector__MR__FaceId__MR__Allocator__MR__FaceId.html#af5418a10ad186d794b99fd5cbe11ab3e",
"classstd__vector__MR__GcodeProcessor__MoveAction.html#ae0a212e135d3de1458232c974440394c",
"classstd__vector__MR__Id__MR__ICPElemtTag__MR__Allocator__MR__Id__MR__ICPElemtTag.html#a31776a363771d1dc9965334f0d859833",
"classstd__vector__MR__MeshBuilder__VertSpan__MR__Allocator__MR__MeshBuilder__VertSpan.html#afe33b36979fb1228bd14a1707ef0da6a",
"classstd__vector__MR__Nesting__MeshXf__MR__Allocator__MR__Nesting__MeshXf.html#adb8c1fbfabe33d14ab588523d4bcb5cc",
"classstd__vector__MR__OutEdge.html#aa01ca2cbc15506f765b4f8a5ec65bf02",
"classstd__vector__MR__RegionId__MR__Allocator__MR__RegionId.html#a0f42c7f2f10ae934f72fb1f59be26946",
"classstd__vector__MR__UndirectedEdgeId__MR__Allocator__MR__UndirectedEdgeId.html#a05f4561afcd6265daba7cb65ef8175eb",
"classstd__vector__MR__Vector3d.html#ad8ff55f598841b29ba1bc2d564f2dec4",
"classstd__vector__MR__VertBitSet.html#aa76a5857b132d0c594409932fec5966b",
"classstd__vector__MR__WeightedShell__ParametersRegions__Region.html#a8c9045d0dcb4bf7a7b9715e559ac3caa",
"classstd__vector__float__MR__Allocator__float.html#a74a4b055bbd8a4d65ee970d675e547fa",
"classstd__vector__std__array__std__filesystem__path__4.html#a8c5a1c8adf66a8abe9bf101c2849763e",
"classstd__vector__std__shared__ptr__MR__Mesh.html#a2439ad8de1dca3c6fe3fc957be577d34",
"classstd__vector__std__shared__ptr__const__MR__Object.html#a16bf7d4152615360d4b9d132266a04af",
"classstd__vector__std__vector__MR__Vector2f.html",
"functions_vars_p.html",
"index_8d_8mts.html#a1625aba1b460364b5e40fec9f73aea7d",
"index_8d_8mts.html#a3709afa7f6b7118efaad49718541f55f",
"index_8d_8mts.html#a5acc8f8836500c5b371b7593c2b0a794",
"index_8d_8mts.html#a7e9c37f177c11745611d1d35941e2ef3",
"index_8d_8mts.html#a9d6272c83670d78b9eda0a0fd2ab3c9a",
"index_8d_8mts.html#ac727c017e26a9cbf14eefb78d56ac716",
"index_8d_8mts.html#aeb55580b5fc57f1bbe3100b9cc82196a",
"namespaceGcodeLoad.html#a943920f781dec3ce5d40eacfb26d777e",
"namespaceMeshLoad.html#aaebf2c48afde00d12637de474e53098c",
"namespacePointsSave.html#ad24e2a6f3cbef0671c3dcf7b265bbc66"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';