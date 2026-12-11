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
"classBitSet.html#a6f6edb68f0989db3dbb70d46afa7bd47",
"classBox1i64.html#a6b23bab5492b9bc726290ccc06dce654",
"classBox3i.html#aa1099bd8db2e91f4651d9d1557692685",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#adbd0ed5dbefd94a8b8bd63eb73b67e30",
"classCNCMachineSettings.html#a4cf5933cb0695d4b7c86598945afc8f3",
"classChangePointCloudPointsAction.html#ae33f15312e778ef34e25ed5aa1b3a3d4",
"classCircleObject.html#af744fee2f9aad6d528e23790d6f09df4",
"classConeObject.html#a898f15a2ea4eab80c1b2238f368b7a04",
"classCutMeshParameters.html#a587b7f24fcad6661facbbc429746e2f7",
"classDecimateSettings.html#a7d1f8037c17c887b99083371faf0b1f3",
"classDistanceMap.html#adee54e68c545da79d070b57555955553",
"classDracoSaveOptions.html#ab618beb86b985a58b6c572e00281c879",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a26e7010a749cac5dc85b822b058cd1f1",
"classEdges.html#acfc95aca0f8c05498a07df705e696e0c",
"classFaceColors.html#ad7afa0487cf03113bc4e90c10ca21679",
"classFastInSphereTesterSoS.html#a6983cbab172dec76ee5804ef3076c2a1",
"classFeatures_1_1MeasureResult__BasicPart.html",
"classFillHoleMetric.html#af06f220b93173acf37d3f701769d8b25",
"classFixUndercuts_1_1FixParams.html#a569b594af271261413568e545208e4ec",
"classGraphEdgeBitSet.html#a05dfaa8e0f5bc2400808810d6e70e305",
"classHeap__double__MR__GraphEdgeId__std__greater__double.html#af56ccf06cf71d68b1707c956dea3da91",
"classId__MR__SurfaceDistanceStartTag.html#ab2bcaa79062c708c4b924ed061f741d5",
"classLaplacian__Attractor.html#a0a142bf6aec5bcc37eb1b7ed6f7fcf80",
"classLineSegm2f.html#a0423e999599ed4e9a86038e7042991da",
"classMarchingCubesParams.html#ab3f2556260b10700bf5bd4cc77e14f06",
"classMatrix4b.html#a555193a438e4652c375167e939b42c10",
"classMeasurementObject.html#ae5c499be30ba772c96f6fa69d2fe1dff",
"classMeshBuilder_1_1MeshPiece.html#a15ba64ceba0ecbb6511f5c1a0f9bc39a",
"classMeshLoadSettings.html#a62a304f9b575c01d4d9a6bffb0c44241",
"classMeshOrPointsObject.html#a7706d6d1fb99b37c664337a878bf064b",
"classMeshToVolumeParams.html#a0a65ff983dc6a5aaed39c2c918ce0c88",
"classMetricToAStarPenalty.html#af237780354014eaebad7c558546e3a70",
"classNesting_1_1MeshXf.html#a3139f8800714ff1183dc992f4103fb58",
"classNoDefInit__MR__GraphVertId.html#aa0e13d43a579bffb81427621e0b50a59",
"classNodeBitSet.html#af3fa938d9f7f904fc4751a4a09ce4d2f",
"classObjVertId.html#a979479f148d9b82b4eb6a2876a32bb1e",
"classObjectDistanceMap.html#ab114b3d8bb54ae0b5deabc174b9d0768",
"classObjectLabel.html#a3e1d22b0c855334aaea046fa9d73ce49",
"classObjectLinesHolder.html#a2bbebff84fec30a04f638eddfa7a7580",
"classObjectMesh.html#abc600a632b2e92e72a5febefeebb6cc0",
"classObjectMeshHolder.html#af919dd23602bf869cf379ad590687be8",
"classObjectPointsHolder.html#ab6d0c68bc959afc40e4947be4a156337",
"classObjectVoxels.html#acee15b9d32417279d5f2e19f4ae8a75f",
"classParallel_1_1CallSimplyMaker.html#ab9effb32819448610d47d22ce4390583",
"classPlane3f.html#ac20db91443a7f86602287529ffc9805f",
"classPointCloudApproxRelaxParams.html#a002424e3213799b72ad176c08f724dd2",
"classPointObject.html#aacb3c564dae8aeaa539e29e2cdcff40c",
"classPointsSave_1_1CtmSavePointsOptions.html#aba22575764e2df3350194fee80c471ff",
"classPolylineToDistanceVolumeParams.html#a76deff671d5dcc2ee8ad43b4f94d870c",
"classPreciseVertCoord.html#ac182157aaae72573ca3548abae61f9ba",
"classRadiusMeasurementObject.html#acf23af6c1830b1c64a8b45e9751fd658",
"classRemeshSettings.html#a547c5d12268ae04d687714c5dcf11fdc",
"classSegmPointd.html#a218c300f007309d2557b978b5af9c4ad",
"classShrinkwrapParameters.html#ac31a1bba3de7c0b4c12853c3d3dec02e",
"classSphere3f.html#aeb196a02e7dca690fba9eeabd48535e6",
"classSymMatrix2b.html#ae7f236cdb7daaf1443620503c7fc0c2c",
"classSymMatrix4b.html#a55190d7c6c2c0f92f85ca4f4db427bc7",
"classTextureId.html#a036b56f2574af3a8c2c460fa2ebe48c0",
"classTriPointd.html#a55d6924febf9b2c547de5b8dd5009f2e",
"classTwoLineSegmClosestPoints__double.html#a1e718d52102fb27320489aedf2471395",
"classUndirectedEdge2RegionMap.html#ad64cde7a06c0f25ad01a244cf9fe49cd",
"classUndirectedEdgeScalars.html#a8054f7d3220eba636ab13d18aa48dbd3",
"classVector2f.html#a92f68171ff2cacf292ebb8f9b62c53c5",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a0e6c1bf8bbb330c4fd80c0e26c961df3",
"classVector__MR__BallPivotCandidate.html#aabeccb8512451edd2c1543ad9ca6ad49",
"classVector__MR__EdgeId__MR__FaceId.html#afc5923b4feafa1e6ccb09c4e25d3594b",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a3d155c7d6ebc9a4c9fba1ea208aff29c",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#a98feab106f8cb5fa1454ce689a68c584",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a3ed875a0039d104d71f2c41e5dcded33",
"classVector__MR__OneMeshContour.html#aadd067d8a74188d9b722a471fdaa149e",
"classVector__MR__RegionId__MR__RegionId.html#a0c5b3e0906f7b6df0399accd8a1b1819",
"classVector__MR__Vector2d__MR__VertId.html#a1ca9e119282406896afd9b42261dee5d",
"classVector__MR__Vector__MR__VarEdgeTri.html#a2dde4c5f5db5e22fd64b68d93f568ec4",
"classVector__MR__VertId__MR__EdgeId.html#a9c445cad697c7ac060830532772b3f8b",
"classVector__MR__WatershedGraph__BdInfo__MR__GraphEdgeId.html#aef0fae11d1a0a9e0e28e219fd2f02421",
"classVector__int.html#affa981b1b750925b6e7ac285a265973c",
"classVector__int__MR__VertId.html#a0cf765423e9837cc05246500e7b42b59",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a384bfa0ddfbb308d8515c305933d2108",
"classVert2RegionMap.html#a606e32679049115ecb73d751f968e4bd",
"classVertCoords2.html#a59a43f656c22b5072051a70153d0708f",
"classViewportProperty__MR__Color.html#a200aea3ae8e8a0e497044d682dde0fdb",
"classVolumeSegmenter.html#a0ff84867cf8a3e17b118f41e8fa6b4dc",
"classVoxelsLoad_1_1DicomVolumeAsVdb.html#abd0d6e419ec84425e6ac7723263504fe",
"classWeightedShell_1_1ParametersRegions__Region.html#a354ede9af110b7a17de7a6f00d27291e",
"classexpected__MR__Image__std__string.html#a0b707c2fafe8e0e54a35cb1858fdf1c9",
"classexpected__MR__UndirectedEdgeBitSet__std__string.html#a193b502c2d4eeb93a868d0d520cbb076",
"classexpected__std__vector__MR__EdgePoint__MR__PathError.html#a22f83914102eb5c5a59de29600652f01",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eq18d8fb05da6047ca80ed54cb7dfbca47.html#aebc9ba0a2a1e2d21c06106dba9b59dba",
"classphmap_1_1phmap__flat__hash__map__MR__NodeId__MR__NodeId__phmap__Hash__MR__NodeId__phmap__Eq3a6680d43111b5cb99f0943b8153fb0b.html#af9433d33a0a946418e43276547bca9b7",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a1b3504fc04250e2521baff0ee98000fd",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__float__phmap__Hash__MR__VertId__phmap__EqualTofc3d12b62dc20817f78b0cc28b119f7d.html#ab740c8fd158adad48aa037fedeed5b20",
"classstd__array__MR__BooleanResultMapper__Maps__2.html#a5dda2de3cd5428e533b2323293acf4b5",
"classstd__function__MR__Processing__from__const__MR__EdgePoint__ref__float__float__ref__float__ref.html#a49ea4721fb9727f8d76b7773afb44992",
"classstd__function__expected__void__std__string__from__MR__VoxelScalars__rvalue__ref__const__MR__Vector3i__ref__int.html#ac12f6770ef37ab8e57c6953b1c9a12e6",
"classstd__function__void__from__MR__UndirectedEdgeId__float__ref__MR__Vector3f__ref.html",
"classstd__optional__MR__MeshOrPoints.html#afb2e66901034d85dbb817b7b68c1e640",
"classstd__optional__std__string.html#af2c8d09960179ef670d21bb8eb78eb87",
"classstd__pair__const__MR__ObjId__MR__ObjId.html#a08b6483d86ffe6502370a28efcbb89c4",
"classstd__shared__ptr__MR__AngleMeasurementObject.html",
"classstd__shared__ptr__MR__ChangeMeshFaceSelectionAction.html#a947bb5f5059c50f5aa69d3d413c69151",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#a1f9dee057a3d5e7018a596b1ed92ffc4",
"classstd__shared__ptr__MR__CylinderObject.html#ad0d882fd62da7b9a898fcb36d8a274f9",
"classstd__shared__ptr__MR__Nesting__IBoxNestingPriority.html#a912cd4c3680e1fcf5584b67cba78fa25",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a1408669af333038ebb519e106f7f1de8",
"classstd__shared__ptr__const__MR__FittedBSplineSurface.html#abb23f715b3673b2244c66333745f043e",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#a4a24f11541a719fc975e4ac1fbab6b7a",
"classstd__vector__MR__AABBTreeWideLeafTri__MR__Allocator__MR__AABBTreeWideLeafTri.html#ad79f2005edf4fb94c8d1d90038dec0f9",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#a9392070f8aab3ad784f592f9198f21cd",
"classstd__vector__MR__EdgePointPair.html#a6bdef94a763c71b1cbb25f3915d2087b",
"classstd__vector__MR__FanRecord__MR__Allocator__MR__FanRecord.html#afa81cf6330591f1628201d5ab00db6d2",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#a757cbe3b12ad584b255b1d2595fb519b",
"classstd__vector__MR__Image.html#a1321392d441c34cad253c6771f1e226b",
"classstd__vector__MR__MeshLoad__NamedMesh.html#ac7549ecd366e0b326c87d1655a8ace68",
"classstd__vector__MR__NodeId.html#aacd198c040cfa2a386261419ae344d38",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a4e6ab72342bbf62a718cdd54eba76325",
"classstd__vector__MR__RigidXf3d.html#ac3e25af5366890cd498a6bda1f960151",
"classstd__vector__MR__UndirectedEdgeUndirectedEdge.html#aec490a1288c843581f01a27fbb545b8a",
"classstd__vector__MR__Vector3f.html#a594a1dae15dc2ca62b4fbed4e92682fb",
"classstd__vector__MR__VertId.html#a5de4cf319c6cd009490a6672ac867624",
"classstd__vector__char.html#aa3cb4c693fc46629b61805f04b72d728",
"classstd__vector__int__MR__Allocator__int.html#a015565859d9c8d685fe266e23da55e18",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#a623f658273f2b56976ed537462c07ce7",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#a58565993dd5dc58bb2c609e3a99d1c81",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a1b2753c4e41b847d3d3fa1868fb1eb0e",
"classstd__vector__std__vector__MR__Vector3f.html",
"globals_eval_x.html",
"index_8d_8mts.html#a1ce128b8a1bbcce50c086ff241a25692",
"index_8d_8mts.html#a3d9c62205e0ef8758caa6f51f5109aef",
"index_8d_8mts.html#a608875ea612db79e87864be3b81c651f",
"index_8d_8mts.html#a84dcc0390eaaa68941cf9c1ca0ffac05",
"index_8d_8mts.html#aa629bcd0cc697ec4ec1b44cd47457ad5",
"index_8d_8mts.html#acd9fdefcd9043c657c82e011e52c11a2",
"index_8d_8mts.html#af286bdca1214c21df6edc9a3d43f1e08",
"namespaceLinesLoad.html#a2768a8bea236fa5da5113806babf8d19",
"namespaceMeshSave.html#a5541814d09812f943894e9093464fd95",
"namespaceTriangulationHelpers.html#af120e10054f57ce618bf20d966a5889f"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';