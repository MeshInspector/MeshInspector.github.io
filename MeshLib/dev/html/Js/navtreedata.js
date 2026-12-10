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
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e8ff155af057c8af1a27e1bca08b08c",
"__all_8d_8mts.html#a4005f32fb2ce2616aaec0185d958c656",
"__all_8d_8mts.html#a521ad0957f3cc8459720865d200bcb49",
"__all_8d_8mts.html#a6795b7d1c8c297c6af663f16d66bfa73",
"__all_8d_8mts.html#a7ad3b00ad0575abf2e983ca4c9e7a387",
"__all_8d_8mts.html#a8d1ee4f5f8d67b9039875ee11bfc2203",
"__all_8d_8mts.html#a9e541d48dee5c10d9894b82a4b31aed5",
"__all_8d_8mts.html#ab0be55158e96209e16c85639810c24bd",
"__all_8d_8mts.html#ac69a8fc95db981b0128edbfdfdb0c891",
"__all_8d_8mts.html#ad9a6a4fdaef900c2b10aa383504c1c99",
"__all_8d_8mts.html#aeba52bb4370574e20282ae007cd9af3f",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca4e81c184ac3ad48a389cd4454c4a05bb",
"classAABBTreePolyline2.html#acfde086fb193ae170b57233cb450eb1b",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a8a1246204a0339daf56d484eec7bc0b8",
"classAlphaShapeNei.html#a9066d3d6b90204db89da6a455b0b4531",
"classBSplineCurve.html#ad6a5a0c53224110b25f989e6aa210d8f",
"classBitSet.html#a742b753ffc693598d9c99ad1aac5a12a",
"classBox1i64.html#a7b05f3df9c0489e9f6397db44cf27012",
"classBox3i.html#aa21c974cda0545330a85ae4544a1f67c",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#aecadb26a23618cab10b0d1d63f5ad074",
"classCNCMachineSettings.html#a4d6990b782bcbb3d9eb775b108c952f7",
"classChangePointCloudPointsAction.html#aeca06d8e5012932ffbd7c9d08bc67cf3",
"classCircleObject.html#afa6265ac81da398a467c063811543903",
"classConeObject.html#a8d3551f84f45339346781064c626e587",
"classCutMeshParameters.html#a725f55b5914c5f0b7c40f5337a8c47ae",
"classDecimateSettings.html#a85a78f36dc514a744463a4fdfa1d51ad",
"classDistanceMap.html#adf4c730dcf5919408b7df7955c833c96",
"classDracoSaveOptions.html#ac129b66ec171cf6c290f5f60c405a94a",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a2c36d5522bc6269c021bd7c35daae399",
"classEdges.html#ad342596e8055d21067c8be6d800af1df",
"classFaceColors.html#ad905b36f08820a29704528480f1daf26",
"classFastInSphereTesterSoS.html#a8d4ab387095e94d7f49054d933199fcc",
"classFeatures_1_1MeasureResult__BasicPart.html",
"classFillHoleMetric.html#afba6fa9af6bfa06b96506f053e81a29d",
"classFixUndercuts_1_1FixParams.html#a5e97d03ccd1975e0b3c8dac424bae6ea",
"classGraphEdgeBitSet.html#a084dec815a7058f103bc607e74d55209",
"classHeap__double__MR__GraphEdgeId__std__greater__double.html#af9974d44ac4ce8a39f90f3026b0ae898",
"classId__MR__SurfaceDistanceStartTag.html#ab2e26d0a34353a9ade3e78044961a68c",
"classLaplacian__Attractor.html#a2120a99067b1ef2d0598d748da9a1fb9",
"classLineSegm2f.html#a14e8ad8f685d903b574df11cf1842f82",
"classMarchingCubesParams.html#ad317ad62e4d0c4c81045501de0d29076",
"classMatrix4b.html#a69b6e1e98fc1282e6ebffc85cf18d281",
"classMeasurementObject.html#ae662c3563e7d09e624eec9dcac2a6489",
"classMeshBuilder_1_1MeshPiece.html#a4a77384f17a340bf658261d99d98d8b8",
"classMeshLoadSettings.html#a6b760b18b02cd3d6c590c7833034548f",
"classMeshOrPointsObject.html#a8fa102f26dfae1f76d70d4d5cb04aba1",
"classMeshToVolumeParams.html#a27c9c8485a5097a89e02ce470c5166d2",
"classMinMaxArg__float__MR__VertId.html",
"classNesting_1_1MeshXf.html#a885e79f94d202026d75fef71fb12ddeb",
"classNoDefInit__MR__GraphVertId.html#ab07e492697e0f7aa88ca3498314269ac",
"classNodeBitSet.html#af76ba452e15b2ba1a18fc90736e761aa",
"classObjVertId.html#ae9f6cfcfce52caf45e7b8ecfdc7e1420",
"classObjectDistanceMap.html#ab154f1089941093ce1da4f7b9a9f4ba9",
"classObjectLabel.html#a3edad668a40126b4211f49416757c039",
"classObjectLinesHolder.html#a2eac3b802e169d687c2aa39e5dcfa839",
"classObjectMesh.html#abcb94258decaf25333a4d8d58feab66f",
"classObjectMeshHolder.html#afb6f4025b5d8290fa2d61a55c5873674",
"classObjectPointsHolder.html#ab858af73d50e76bb54a907684ca78013",
"classObjectVoxels.html#ad13218d149e9a1aaadd4219c047ca547",
"classParallel_1_1CallSimplyMaker.html#aed78422d01fba70171f248aa5ff87eca",
"classPlane3f.html#acfead23a82411ccb8286df29f0606a94",
"classPointCloudApproxRelaxParams.html#a1ac1bdb9d8affe08b8389e11c098e3d1",
"classPointObject.html#ab3917716d6eb85cd44f1096362475bf4",
"classPointsSave_1_1CtmSavePointsOptions.html#aba22575764e2df3350194fee80c471ff",
"classPolylineToDistanceVolumeParams.html#a858071f02df8992fa1c209a184f3e3c1",
"classPreciseVertCoord.html#ac4ba9e16dcc11a3b87db631d23c83a7c",
"classRadiusMeasurementObject.html#ad67b774ba7c338885d75fc8088dbb241",
"classRemeshSettings.html#a8434d631da54fbb8db1fc027215b8721",
"classSegmPointd.html#a2956c1c7e39baafbb9d1a98492625549",
"classShrinkwrapParameters.html#ad0cf729f286f7dd5ef323f38e648856a",
"classSphere3f.html#afea20d317d690bfdcaa3cd33365775d0",
"classSymMatrix2b.html#ae854d0975596297617c8b8b8ff133c29",
"classSymMatrix4b.html#a60a69a2a16d516cd5eae723a7e22f8f1",
"classTextureId.html#a15147287e5943305c8c820c100229a47",
"classTriPointd.html#a8889fd3bf1a4600be72b4051405de6be",
"classTwoLineSegmClosestPoints__double.html#a23c164c68ab145868779099d3e4c7bde",
"classUndirectedEdge2RegionMap.html#ad6b88f85381215da6b724677b2007ac5",
"classUndirectedEdgeScalars.html#a86320b9a79369de8e5a6e3f5bcc6410b",
"classVector2f.html#aa863d0eaa5c4f513ba4054988b7836c7",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a144830d053659f9dcd6da037be1fc54f",
"classVector__MR__BallPivotCandidate.html#aacdfb6f1728fd42d01ec115a376961da",
"classVector__MR__EdgeId__MR__FaceId.html#aff9d8854f6febb7a5850e4aad0b67acd",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a4bbbdf05e23c885b08b5b053c3aec6e3",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#a9ca5041c9bb834d65d1b25c3dc0142ec",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a4054d1599c8b7c3ae1cb6c4368b1ccef",
"classVector__MR__OneMeshContour.html#ac20e1d8943a859d94805614f2e32a985",
"classVector__MR__RegionId__MR__RegionId.html#a22b7cc3bbd452b7bcb59ddb18735a610",
"classVector__MR__Vector2d__MR__VertId.html#a1e4df314ed3a45050672b3c6f12bd529",
"classVector__MR__Vector__MR__VarEdgeTri.html#a34cee3f11b6c2261a658dba587742d3e",
"classVector__MR__VertId__MR__EdgeId.html#a9ea8e89f1adcc8c383b3266202c835d6",
"classVector__MR__WatershedGraph__BdInfo__MR__GraphEdgeId.html#aefbaa6a78a1c8311c842415dd667e973",
"classVector__int__MR__FaceId.html",
"classVector__int__MR__VertId.html#a1260890e702473d32eeda09b31aaa1d1",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a4a44974c82481da6df2112244b671cb6",
"classVert2RegionMap.html#a64527a51f17b82afc9e720fa442358c8",
"classVertCoords2.html#a649d7da934f33a61738a6455ac32d62b",
"classViewportProperty__MR__Color.html#a22103790c2a5527ae1f351ef44630fcc",
"classVolumeSegmenter.html#a11fb9d46399494c35e999adf2621cc87",
"classVoxelsLoad_1_1DicomVolumeAsVdb.html#abd0d6e419ec84425e6ac7723263504fe",
"classWeightedShell_1_1ParametersRegions__Region.html#a75bcfbe1bd3a3210dbc5d285cc8aaf1c",
"classexpected__MR__Image__std__string.html#a1223425d2617e1d463b2eb6c70eb63c9",
"classexpected__MR__UndirectedEdgeBitSet__std__string.html#a1993e8e8ba90efc86785aa2b4aa55797",
"classexpected__std__vector__MR__EdgePoint__MR__PathError.html#a4cc4dcc4d01b0d5fa43c583157afe86f",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eq18d8fb05da6047ca80ed54cb7dfbca47.html#af8befd0669b1095bd84646043ef58138",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal0606eab110832bdff11810799cbc95d1.html",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a1d698c43a26965f9ce9374ea48c2520f",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__float__phmap__Hash__MR__VertId__phmap__EqualTofc3d12b62dc20817f78b0cc28b119f7d.html#ad801f3159745cd5bbe9c0a552dd52185",
"classstd__array__MR__BooleanResultMapper__Maps__2.html#a76c412e0541c14c05b66a3d4edd55927",
"classstd__function__MR__Processing__from__const__MR__EdgePoint__ref__float__float__ref__float__ref.html#a5b10ca2d0beedb055ec4f505be64c1a8",
"classstd__function__expected__void__std__string__from__MR__VoxelScalars__rvalue__ref__const__MR__Vector3i__ref__int.html#ae29a187c7789942f93a3cfcab15e5da7",
"classstd__function__void__from__MR__UndirectedEdgeId__float__ref__MR__Vector3f__ref.html#a1ecd3c58b5132eb1fe2bad88aaa9b4ed",
"classstd__optional__MR__MeshOrPointsXf.html",
"classstd__optional__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html",
"classstd__pair__const__MR__ObjId__MR__ObjId.html#a709dc5c49c3a37550ddc8e914195e6e5",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#a0383dcc73ea42ae7b129c471fe949476",
"classstd__shared__ptr__MR__ChangeMeshFaceSelectionAction.html#a96f622f5e855be5848b59baf7c5d6b69",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#a2748625f449c4b72aaed8d895fd62c58",
"classstd__shared__ptr__MR__CylinderObject.html#af34e91534c0614fe473d9ef9434a8ec0",
"classstd__shared__ptr__MR__Nesting__IBoxNestingPriority.html#a93688345f0b9b552f19343738209763d",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a2b753f6b51dd20d50c2640650780491f",
"classstd__shared__ptr__const__MR__FittedBSplineSurface.html#ac53da7215d41c84f2a5efad86e0f73cb",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#a505ecbbdae37c9e976d42d29205d35b5",
"classstd__vector__MR__AABBTreeWideLeafTri__MR__Allocator__MR__AABBTreeWideLeafTri.html#aea5b928060bcde2da3adef5ce2e53b6d",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#a9df2e6e538a312c5050d19ca6cd65809",
"classstd__vector__MR__EdgePointPair.html#a6f98e70803af91d0571bbd2027a2b46d",
"classstd__vector__MR__FeatureObjectSharedProperty.html",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#a7cf24b02eff1ce7b14193309a4df76a2",
"classstd__vector__MR__Image.html#a14daadffb54d1353eeb8680ccf144397",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html",
"classstd__vector__MR__NodeId.html#ab0186d35998c3d02db2fc8091482d764",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a4ffecc3f9e245fb1a4d7a0bf3b55e142",
"classstd__vector__MR__RigidXf3d.html#aca3e868486cc6d79102030f052844945",
"classstd__vector__MR__UndirectedEdgeUndirectedEdge.html#af81bce1b6b36acd6a0a0bf4340b27cbc",
"classstd__vector__MR__Vector3f.html#a5aa414315c04206c79a5c47ac7e8a879",
"classstd__vector__MR__VertId.html#a64e503792ef1abf51509c10ff0f6a4a3",
"classstd__vector__char.html#aa4dfbcd98e7fad9b39a2ef9d78ae942c",
"classstd__vector__int__MR__Allocator__int.html#a020f0ddbcc05a07c0aa47af1b5f34a1e",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#a646542a5d24f316c9301609d68a13a78",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#a6900a6cc3cff987259cc23f30afe64ba",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a280507e16c19f60b7f6d178ef2081b31",
"classstd__vector__std__vector__MR__Vector3f.html#a04e3cba25614e45e62934a57b86611c1",
"globals_eval_y.html",
"index_8d_8mts.html#a1cfd44df4488c64185f0c185bf5a8f95",
"index_8d_8mts.html#a3dc5f56aa758f10390cd31a99cc3871b",
"index_8d_8mts.html#a60bf717845287475205df5de6079d87e",
"index_8d_8mts.html#a84e319f7ab82a4463acba2d3aa2e9b3a",
"index_8d_8mts.html#aa64236d56fb915cf016ec27619cde38b",
"index_8d_8mts.html#acde9ae067d8ce5ad52f37e16acc67d9c",
"index_8d_8mts.html#af2b72f2d5e131d3477a949ced171f42f",
"namespaceLinesLoad.html#a325fab64f0c76d8b0a6baaab7646e983",
"namespaceMeshSave.html#a56635960d456a9adc05182cace5082c8",
"namespaceTriangulationHelpers.html#afbb6951f6e27fd454723523469143c3e"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';